import api from '../axios';

export const knowledgeService = {
  search: async (q, { subject, signal } = {}) => {
    const response = await api.get('/api/knowledge/search', {
      params: { q, ...(subject ? { subject } : {}) },
      signal,
    });
    return response.data?.data ?? { mode: 'keyword', results: [] };
  },
  ask: async (question, { subject, interviewMode = false, signal } = {}) => {
    const response = await api.post(
      '/api/knowledge/ask',
      { question, ...(subject ? { subject } : {}), interviewMode },
      { signal }
    );
    return response.data?.data;
  },
};
