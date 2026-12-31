const { z } = require('zod');
const values = require('./learning.constants');
const AppError = require('../../shared/http/AppError');

const text = max => z.string().trim().min(1).max(max);
const ownerIdSchema = z.string().regex(/^[a-f0-9]{24}$/i);

// Trusted producers use the same bounded contract before the service writes anything.
const observationSchema = z.object({
  sourceEventId: text(200),
  attemptId: text(200),
  activity: z.object({
    kind: z.enum(['notes-section', 'notes-topic', 'roadmap-step', 'sheet-topic', 'problem', 'thinking-task']),
    id: text(600),
  }).strict(),
  activityVersion: text(80),
  skillId: text(120),
  dimension: z.enum(values.dimension),
  criterionId: text(120),
  rubricVersion: text(80),
  method: z.enum(values.method),
  assistance: z.enum(values.assistance),
  outcome: z.enum(values.outcome),
  occurredAt: z.iso.datetime({ offset: true })
    .transform(value => new Date(value))
    .refine(value => value.getTime() <= Date.now(), 'Evidence cannot be dated in the future.'),
  supersedesId: ownerIdSchema.optional(),
}).strict();

const evidenceQuerySchema = z.object({
  skillId: z.string().trim().min(1).max(120).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
}).strict();

const producerContextSchema = z.object({
  userId: z.preprocess(value => String(value), ownerIdSchema),
  source: z.enum(values.source),
}).strict();

function parseInput(schema, value, message) {
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    throw new AppError(422, message, parsed.error.issues.map(issue => issue.message));
  }
  return parsed.data;
}

const parseObservation = input => parseInput(observationSchema, input, 'Invalid learning evidence.');
const parseProducerContext = input => parseInput(producerContextSchema, input, 'Invalid evidence producer context.');
const parseOwnerId = input => parseInput(ownerIdSchema, String(input), 'A valid evidence owner is required.');
const parseEvidenceQuery = input => parseInput(evidenceQuerySchema, input, 'Invalid evidence query.');

module.exports = { evidenceQuerySchema, parseObservation, parseProducerContext, parseOwnerId, parseEvidenceQuery };
