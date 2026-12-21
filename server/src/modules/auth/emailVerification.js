const { randomBytes } = require('node:crypto');
const User = require('./auth.model');
const AppError = require('../../shared/http/AppError');
const { hashToken } = require('./tokens');
const { sendEmail, isEmailConfigured, settings } = require('./email.service');

const LINK_MS = 24 * 60 * 60 * 1000;
const RESEND_MS = 60 * 1000;

async function sendVerification(userId) {
  if (!isEmailConfigured()) throw new AppError(503, 'Verification email is unavailable right now. Try again later.');
  const now = new Date();
  const token = randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const user = await User.findOneAndUpdate(
    {
      _id: userId,
      emailVerified: { $ne: true },
      $or: [
        { 'emailVerification.sentAt': { $exists: false } },
        { 'emailVerification.sentAt': { $lte: new Date(now.getTime() - RESEND_MS) } },
      ],
    },
    { $set: { emailVerification: { tokenHash, sentAt: now, expiresAt: new Date(now.getTime() + LINK_MS) } } }
  );
  if (!user) return;

  // Keep the token in the fragment so a browser never sends it to the page host.
  const link = settings().clientUrl + '/profile#verify-email=' + token;
  try {
    await sendEmail({
      to: user.email,
      subject: 'Verify your PrepStack email',
      text: 'Sign in to PrepStack and open this link within 24 hours to verify your email:\n\n' + link +
        '\n\nIf you did not create this account, ignore this email.',
    });
  } catch {
    await User.updateOne({ _id: userId, 'emailVerification.tokenHash': tokenHash }, { $unset: { emailVerification: 1 } });
    throw new AppError(503, 'We could not send the verification email. Try again later.');
  }
}

async function verifyEmail(userId, token) {
  const user = await User.findOneAndUpdate(
    {
      _id: userId,
      'emailVerification.tokenHash': hashToken(token),
      'emailVerification.expiresAt': { $gt: new Date() },
    },
    { $set: { emailVerified: true }, $unset: { emailVerification: 1 } },
    { returnDocument: 'after' }
  );
  if (!user) throw new AppError(400, 'This link is invalid or expired for this account. Request a new verification email.');
  return user;
}

module.exports = { sendVerification, verifyEmail };
