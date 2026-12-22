const { sendSuccess } = require('../../shared/http/responseFormatter');
const { currentEvidence } = require('./evidence.service');

async function getEvidence(req, res, next) {
  try {
    const observations = await currentEvidence(req.user._id, req.query);
    sendSuccess(res, 200, 'Learning evidence loaded.', { observations });
  } catch (error) {
    next(error);
  }
}

module.exports = { getEvidence };
