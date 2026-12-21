require('dotenv').config()

// Fail fast on missing JWT secrets instead of erroring later on first jwt.sign/verify call
if (!process.env.ACCESS_SECRET || !process.env.REFRESH_SECRET) {
  console.error('❌ Missing ACCESS_SECRET and/or REFRESH_SECRET in environment. Server cannot start.');
  process.exit(1);
}
// Without the Google client ID the server cannot check that a Google sign-in token was made for THIS app
if (!process.env.GOOGLE_CLIENT_ID) {
  console.error('❌ Missing GOOGLE_CLIENT_ID in environment. Server cannot start.');
  process.exit(1);
}
if (process.env.ACCESS_SECRET.length < 32 || process.env.REFRESH_SECRET.length < 32) {
  console.warn('⚠️  ACCESS_SECRET/REFRESH_SECRET is shorter than the recommended 32 chars.');
}

if (process.env.NODE_ENV === 'development') {
  console.warn('Development mode returns stack traces in API errors. Use NODE_ENV=production on public hosts.');
}

const mongoose = require('mongoose');
const dns = require('dns');
const app = require('./src/app');
const connectToDB = require('./src/shared/config/database')
const { describeProviders } = require('./src/modules/ai/ai.service')
const { describeEmail, isEmailConfigured } = require('./src/modules/auth/email.service')
const { connectRedis, closeRedis } = require('./src/shared/config/redis')

// Indexes are built in the background when the DB connects. If one fails (e.g. old data already breaks a unique
// rule), the app keeps running, so say so loudly instead of staying silent.
for (const name of mongoose.modelNames()) {
  mongoose.model(name).on('index', (err) => {
    if (err) console.error(`⚠️  Could not build an index on "${name}": ${err.message} (fix the conflicting data, then restart)`);
  });
}

// Force public DNS (works around ISPs that cannot resolve mongodb+srv SRV records).
// Opt-in only, so a production host can never pick it up by accident.
if (process.env.ENABLE_CUSTOM_DNS === 'true') {
  dns.setServers(['1.1.1.1', '8.8.8.8']);
}

const PORT = process.env.PORT || 3000;

let server;
let shuttingDown = false;

// Stop accepting requests, let in-flight ones finish, close the DB connection, then exit.
const shutdown = (reason, exitCode = 0) => {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`${reason}: shutting down...`);

  // Hard stop if something refuses to close
  setTimeout(() => {
    console.error('Shutdown took longer than 10s, forcing exit.');
    process.exit(1);
  }, 10000).unref();

  if (!server) return process.exit(exitCode);

  server.close(async () => {
    try {
      await mongoose.connection.close();
    } catch (err) {
      console.error('Error closing MongoDB connection:', err.message);
    }
    await closeRedis();
    process.exit(exitCode);
  });
  server.closeIdleConnections(); // keep-alive sockets would otherwise hold close() open
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => {
  console.error('Unhandled promise rejection:', err);
  shutdown('Unhandled rejection', 1);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  shutdown('Uncaught exception', 1);
});

const start = async () => {
  // Only start listening once the database is reachable (connectToDB exits the process if it is not)
  await connectToDB();
  server = app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
  });

  // Say which AI providers are configured (names only, never keys)
  const aiProviders = describeProviders();
  if (aiProviders.length) console.log(`AI providers, tried in this order: ${aiProviders.join(' -> ')}`);
  else console.warn('⚠️  No AI provider configured (set GOOGLE_API_KEY and/or GROQ_API_KEY): project idea generation will answer 503.');

  // Redis is optional and connects in the background: the server does not wait for it (it says which way it runs)
  connectRedis();

  // Same for email (password reset): says whether it is set up, never shows a key or address
  if (isEmailConfigured()) console.log(describeEmail());
  else console.warn('⚠️  ' + describeEmail() + ': set EMAIL_PROVIDER, EMAIL_FROM, BREVO_SMTP_LOGIN, BREVO_SMTP_KEY and CLIENT_URL.');
};

start();
