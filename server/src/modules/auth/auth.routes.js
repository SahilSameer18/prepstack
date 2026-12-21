const express = require('express');
const authController = require('./auth.controller')
const authMiddleware = require('./auth.middleware')
const { accountActionLimiter, authLimiter, registerLimiter, linkGoogleLimiter, refreshLimiter, forgotPasswordLimiter, resetPasswordLimiter } = require('../../shared/http/rateLimit.middleware')
const validate = require('../../shared/http/validate.middleware')
const { registerSchema, loginSchema, googleLoginSchema, setPasswordSchema, forgotPasswordSchema, resetPasswordSchema, googleConfirmationSchema, verifyEmailSchema } = require('./auth.validators')

const authRouter = express.Router();

// register user
authRouter.post('/register', registerLimiter, validate(registerSchema), authController.registerUser);

// login user
authRouter.post('/login', authLimiter, validate(loginSchema), authController.loginUser);

// forgotten password: email a one-time link, then set a new password with it
authRouter.post('/forgot-password', forgotPasswordLimiter, validate(forgotPasswordSchema), authController.forgotPassword);
authRouter.post('/reset-password', resetPasswordLimiter, validate(resetPasswordSchema), authController.resetPassword);

// Verify mailbox ownership while signed in to the matching account.
authRouter.post('/resend-verification', authMiddleware, authLimiter, authController.requestVerificationEmail);
authRouter.post('/verify-email', authMiddleware, accountActionLimiter, validate(verifyEmailSchema), authController.confirmEmail);

// refresh access token
authRouter.post('/refresh', refreshLimiter, authController.refreshAccessToken);

// clear current device token cookie to logout user
authRouter.post('/logout', authMiddleware, authController.logoutUser);

// revoke all active device sessions globally
authRouter.post('/logout-all', authMiddleware, authController.logoutAllDevices);

// get current user
authRouter.get('/current-user', authMiddleware, authController.getCurrentUser);

// Google OAuth: new login / registration
authRouter.post('/google', authLimiter, validate(googleLoginSchema), authController.googleLogin);

// Google Account Linking: authenticated user only
authRouter.post('/link-google', linkGoogleLimiter, authMiddleware, validate(googleLoginSchema), authController.linkGoogle);

// Set password for OAuth users
authRouter.post('/google-confirmation', authMiddleware, authLimiter, validate(googleConfirmationSchema), authController.requestGoogleConfirmation);
authRouter.put('/set-password', authMiddleware, accountActionLimiter, validate(setPasswordSchema), authController.setPassword);

// Active device session management
authRouter.get('/sessions', authMiddleware, authController.getActiveSessions);
authRouter.delete('/sessions/:sessionId', authMiddleware, authController.revokeSession);

module.exports = authRouter;
