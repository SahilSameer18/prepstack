const service = require('./thinking.service');
const { sendSuccess } = require('../../shared/http/responseFormatter');

const handle = action => async (req, res, next) => {
  res.set('Cache-Control', 'private, no-store');
  try { sendSuccess(res, 200, 'Reasoning activity loaded.', await action(req)); }
  catch (error) { next(error); }
};

module.exports = {
  start: handle(async req => ({ attempt: await service.startAttempt(req.user._id, req.body) })),
  read: handle(async req => ({ attempt: await service.readAttempt(req.user._id, req.params.attemptId) })),
  patch: handle(async req => ({ attempt: await service.patchAttempt(req.user._id, req.params.attemptId, req.body) })),
  complete: handle(async req => ({ attempt: await service.completeAttempt(req.user._id, req.params.attemptId, req.body) })),
  progress: handle(req => service.progress(req.user._id)),
  recommendations: handle(req => service.recommendations(req.user._id)),
};
