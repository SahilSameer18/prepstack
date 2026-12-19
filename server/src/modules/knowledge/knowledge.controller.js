const { searchKnowledge } = require('./knowledge.service');
const { askPrepStack } = require('./knowledge.ask.service');
const { acquireLock } = require('../../shared/infra/lock');
const AppError = require('../../shared/http/AppError');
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

async function askKnowledgeController(req, res, next) {
  const lock = await acquireLock('knowledge-ask', req.user._id.toString(), 60_000);
  if (!lock) {
    return next(new AppError(409, 'Another question is already being answered. Please wait a moment.'));
  }
  try {
    const { question, subject, interviewMode } = req.body;
    const data = await askPrepStack({ userId: req.user._id, question, subject, interviewMode });
    return sendSuccess(res, 200, 'Answer fetched', data);
  } catch (err) {
    return next(err);
  } finally {
    await lock.release();
  }
}

module.exports = { searchKnowledgeController, askKnowledgeController };
