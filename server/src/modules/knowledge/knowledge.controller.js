const { searchKnowledge } = require('./knowledge.service');
const { sendSuccess } = require('../../shared/http/responseFormatter');

async function searchKnowledgeController(req, res, next) {
  try {
    const { q, subject } = req.query;
    const data = await searchKnowledge({ q, subject });
    return sendSuccess(res, 200, 'Search results fetched', data);
  } catch (err) {
    return next(err);
  }
}

module.exports = { searchKnowledgeController };
