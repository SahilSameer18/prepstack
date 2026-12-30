export const IDEMPOTENCY_PATH = '/backend/lessons/idempotency';
export const lessonVersion = '1.1.0';

export const lessonSections = [
  ['problem', 'Follow the request'],
  ['meaning', 'Define the promise'],
  ['identity', 'Identify the action'],
  ['atomic', 'Coordinate local work'],
  ['remote', 'Cross a system boundary'],
  ['recovery', 'Recover safely'],
  ['recovery-ownership', 'Coordinate recovery workers'],
  ['contract', 'Write the contract'],
];

export const sources = [
  { id: 'http', title: 'RFC 9110 · §9.2.2', kind: 'HTTP semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2', scope: 'Idempotency describes the intended effect of repeating a request. It does not require identical responses.' },
  { id: 'aws', title: 'AWS Builders’ Library', kind: 'Request identity and recovery', url: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/', scope: 'Caller intent, atomic recording, late requests and reusing an identifier with different inputs.' },
  { id: 'postgres', title: 'PostgreSQL 18 · Constraints', kind: 'Local database guarantees', url: 'https://www.postgresql.org/docs/18/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS', scope: 'Composite uniqueness and non-null identity columns. Local constraints do not make remote effects atomic.' },
  { id: 'stripe', title: 'Stripe · Idempotent requests', kind: 'A version-specific provider contract', url: 'https://docs.stripe.com/api/idempotent_requests', scope: 'Parameter matching and retained identities. API v1 and v2 have different failure/retry behavior; check the version you use.' },
];

// The diagram is a deterministic teaching model, never a live order or payment.
export function requestEvent(step, protectedRetry) {
  const shared = [
    { title: 'The client sends one intended order', client: 'Waiting for confirmation', service: 'Request received', database: 'No order yet', count: 0, note: 'A logical action can have more than one network attempt.' },
    { title: 'The database commits the order', client: 'Still waiting', service: 'Commit confirmed', database: protectedRetry ? '1 order + recorded result' : '1 order; no duplicate record', count: 1, note: protectedRetry ? 'The order and its replay record commit in the same local transaction.' : 'The order commits, but the service has no record linking it to this action.' },
    { title: 'The reply is lost', client: 'Outcome unknown', service: 'Reply sent; receipt unknown', database: protectedRetry ? '1 order + recorded result' : '1 order; no duplicate record', count: 1, note: 'A timeout does not undo committed work.' },
    { title: 'The client retries the intended action', client: 'Waiting again', service: protectedRetry ? 'Reads the same operation identity' : 'Treats the attempt as new work', database: protectedRetry ? 'Recorded result found' : 'No operation record to find', count: 1, note: protectedRetry ? 'This retry keeps the original key and matching inputs.' : 'A fresh attempt is mistaken for another intended order.' },
  ];
  return shared[step] || (protectedRetry
    ? { title: 'Return the recorded outcome', client: 'Order confirmed', service: 'Replays the authorised result', database: '1 order; no second effect', count: 1, note: 'One intended order, repeated requests, one committed effect.' }
    : { title: 'A second order is created', client: 'Receives a confirmation', service: 'Creates another order', database: '2 orders for one intended action', count: 2, note: 'The missing reply was mistaken for missing work.' });
}
