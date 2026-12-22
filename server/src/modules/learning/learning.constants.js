// Shared vocabulary for request validation and stored evidence.
module.exports = {
  source: ['planner-legacy', 'notes', 'dsa', 'sql', 'lld', 'debuglab', 'simulation', 'project'],
  dimension: ['recall', 'reasoning', 'implementation', 'transfer', 'defense'],
  method: ['self-reported', 'test-checked', 'human-reviewed', 'AI-advised'],
  assistance: ['independent', 'hinted', 'solution-seen', 'AI-assisted', 'unknown'],
  outcome: ['demonstrated', 'partial', 'not-demonstrated', 'unevaluated'],
};
