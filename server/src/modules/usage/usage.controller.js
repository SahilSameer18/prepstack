const projectModel = require('../project/project.model');
const Report = require('../analyzer/interviewReport.model');
const KnowledgeAskUsage = require('../knowledge/knowledgeAskUsage.model');
const { getAskPerDay } = require('../knowledge/knowledge.ask.service');
const { projectsPerDay, reportsPerDay } = require('../../shared/config/limits');
const { dailyUsage } = require('../../shared/usage/usage.service');
const { sendSuccess } = require('../../shared/http/responseFormatter');

// GET /api/usage: how much of today's allowance the user has used, for the forms to show before the user hits a limit.
const getUsage = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const [projects, reports, ask] = await Promise.all([
      dailyUsage(projectModel, userId, projectsPerDay()),
      dailyUsage(Report, userId, reportsPerDay()),
      dailyUsage(KnowledgeAskUsage, userId, getAskPerDay()),
    ]);
    sendSuccess(res, 200, 'Usage fetched successfully', { projects, reports, ask });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsage };
