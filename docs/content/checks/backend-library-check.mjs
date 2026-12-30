// Reuses installed libraries without loading app configuration or its server.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const require = createRequire(resolve(root, 'server/package.json'));
const jwt = require('jsonwebtoken');
const { WebSocketServer } = require('ws');
const checks = [];
const record = (name, run) => { run(); checks.push({ name, result: 'passed' }); };
// Public, fixed fixture value only. Never use this example secret in a service.
const key = 'PUBLIC-TEACHING-FIXTURE-ONLY-NOT-A-REAL-SECRET';
const payload = { sub: 'learner-fixture', iss: 'https://issuer.example', aud: 'orders', exp: 200, nbf: 100 };
const token = jwt.sign(payload, key, { algorithm: 'HS256', noTimestamp: true });
const options = { algorithms: ['HS256'], issuer: payload.iss, audience: 'orders', clockTimestamp: 150 };
record('established-library-accepts-selected-issuer-audience-time-policy', () => assert.equal(jwt.verify(token, key, options).sub, payload.sub));
for (const [name, changed] of [['expired', { clockTimestamp: 200 }], ['not-yet-valid', { clockTimestamp: 99 }], ['wrong-audience', { audience: 'other' }], ['wrong-issuer', { issuer: 'https://other.example' }]]) {
  record(name, () => assert.throws(() => jwt.verify(token, key, { ...options, ...changed })));
}
record('unsigned-decoding-is-not-verification', () => {
  assert.equal(jwt.decode(token).sub, payload.sub);
  assert.throws(() => jwt.verify('not-a-token', key, options));
});

// Native Node24 browser-compatible client against the already installed ws server.
// No hand-written handshake, frames, signatures or cryptographic primitives.
const server = new WebSocketServer({ host: '127.0.0.1', port: 0, maxPayload: 256 });
await once(server, 'listening');
server.on('connection', socket => socket.on('message', data => socket.send(data.toString())));
let client;
try {
  client = new WebSocket(`ws://127.0.0.1:${server.address().port}`);
  await once(client, 'open');
  const message = once(client, 'message');
  client.send('order:41');
  assert.equal((await message)[0].data, 'order:41');
  checks.push({ name: 'actual-websocket-library-interoperability', result: 'passed' });
  const closed = once(client, 'close'); client.close(1000, 'fixture complete');
  assert.equal((await closed)[0].code, 1000);
  checks.push({ name: 'actual-websocket-clean-close', result: 'passed' });
} finally {
  client?.close();
  for (const socket of server.clients) socket.terminate();
  await new Promise(resolve => server.close(resolve));
}
const report = {
  scope: 'Established-library functional checks and isolated loopback interoperability, not cryptanalysis or a complete authentication/WebSocket service.',
  runtime: process.version,
  versions: { jsonwebtoken: require('jsonwebtoken/package.json').version, ws: require('ws/package.json').version },
  checks,
  limits: ['No live issuer, OAuth provider, TLS proxy, credential, signature SDK or production configuration used.', 'JWT functional verification does not establish application authorization or revocation.', 'ws is an existing installed transitive library used for this check, not a new product or download dependency.'],
};
await writeFile(new URL('./backend-library-output.json', import.meta.url), JSON.stringify(report, null, 2) + '\n');
console.log(`PASS ${checks.length} existing-library/loopback checks.`);
