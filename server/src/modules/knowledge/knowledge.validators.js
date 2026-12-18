const { z } = require('zod');

const searchQuerySchema = z.object({
  q: z
    .string()
    .trim()
    .min(2, 'Search query must be at least 2 characters')
    .max(200, 'Search query must be at most 200 characters'),
  subject: z.string().trim().min(1).max(40).optional(),
});

module.exports = { searchQuerySchema };
