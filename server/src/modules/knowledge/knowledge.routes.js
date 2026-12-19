const express = require('express');
const authMiddleware = require('../auth/auth.middleware');
const validate = require('../../shared/http/validate.middleware');
const { knowledgeSearchLimiter, knowledgeAskLimiter } = require('../../shared/http/rateLimit.middleware');
const { searchQuerySchema, askBodySchema } = require('./knowledge.validators');
const { searchKnowledgeController, askKnowledgeController } = require('./knowledge.controller');

const knowledgeRouter = express.Router();

// Public semantic + keyword search over PrepStack's CS notes, roadmaps, and behavioral bank (IP-limited).
knowledgeRouter.get('/search', knowledgeSearchLimiter, validate(searchQuerySchema, 'query'), searchKnowledgeController);

// Logged-in Ask PrepStack grounded Q&A strictly over CS notes (per-user limited + 409 in-flight lock).
knowledgeRouter.post('/ask', authMiddleware, knowledgeAskLimiter, validate(askBodySchema), askKnowledgeController);

module.exports = knowledgeRouter;
