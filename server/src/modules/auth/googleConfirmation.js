const { randomBytes } = require('node:crypto');
const googleClient = require('./googleClient');
const User = require('./auth.model');
const AppError = require('../../shared/http/AppError');
const { hashToken } = require('./tokens');

const CONFIRMATION_MS = 5 * 60 * 1000;

async function verifyGoogleToken(idToken, invalidStatus = 401) {
  try {
    const ticket = await googleClient.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
    return ticket.getPayload();
  } catch {
    throw new AppError(invalidStatus, 'Invalid Google sign-in token. Please try again.');
  }
}

async function startGoogleConfirmation(user, action) {
  const nonce = randomBytes(32).toString('hex');
  const result = await User.updateOne(
    {
      _id: user._id,
      password: null,
      'providers.providerName': 'google',
      refreshTokens: { $elemMatch: { _id: user.sid, expiresAt: { $gt: new Date() } } },
    },
    { $set: { 'refreshTokens.$.googleConfirmation': {
      action, nonceHash: hashToken(nonce), expiresAt: new Date(Date.now() + CONFIRMATION_MS),
    } } }
  );
  if (!result.matchedCount) throw new AppError(403, 'Google confirmation is unavailable. Sign in again and retry.');
  return nonce;
}

async function consumeGoogleConfirmation(user, sid, action, idToken) {
  if (!idToken) throw new AppError(403, 'Confirm with Google before continuing.');

  const payload = await verifyGoogleToken(idToken, 403);
  const linked = user.providers.some((provider) => provider.providerName === 'google' && provider.providerId === payload?.sub);
  if (!linked || !payload.email_verified || payload.email?.toLowerCase() !== user.email || typeof payload.nonce !== 'string') {
    throw new AppError(403, 'Use the Google account linked to this profile to confirm.');
  }

  // Only a credential for this action and session can consume the challenge, once.
  const now = new Date();
  const result = await User.updateOne(
    {
      _id: user._id,
      password: null,
      refreshTokens: { $elemMatch: {
        _id: sid,
        expiresAt: { $gt: now },
        'googleConfirmation.action': action,
        'googleConfirmation.nonceHash': hashToken(payload.nonce),
        'googleConfirmation.expiresAt': { $gt: now },
      } },
    },
    { $unset: { 'refreshTokens.$.googleConfirmation': 1 } }
  );
  if (!result.matchedCount) throw new AppError(403, 'This Google confirmation expired or was already used. Start a new confirmation.');
}

module.exports = { verifyGoogleToken, startGoogleConfirmation, consumeGoogleConfirmation };
