import api from '../axios';

export const knowledgeService = {
  search: async (q, { subject, signal } = {}) => {
    const response = await api.get('/api/knowledge/search', {
      params: { q, ...(subject ? { subject } : {}) },
      signal,
    });
    return response.data?.data ?? { mode: 'keyword', results: [] };
  },
};
