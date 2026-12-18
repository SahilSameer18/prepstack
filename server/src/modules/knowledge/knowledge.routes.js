const express = require('express');
const validate = require('../../shared/http/validate.middleware');
const { knowledgeSearchLimiter } = require('../../shared/http/rateLimit.middleware');
const { searchQuerySchema } = require('./knowledge.validators');
const { searchKnowledgeController } = require('./knowledge.controller');

const knowledgeRouter = express.Router();

// Public semantic + keyword search over PrepStack's CS notes, roadmaps, and behavioral bank (IP-limited).
knowledgeRouter.get('/search', knowledgeSearchLimiter, validate(searchQuerySchema, 'query'), searchKnowledgeController);

module.exports = knowledgeRouter;
