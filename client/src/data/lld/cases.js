import game from './cases/tic-tac-toe.json' with { type: 'json' };
import parking from './cases/parking-lot.json' with { type: 'json' };
import expenses from './cases/splitwise.json' with { type: 'json' };
import cache from './cases/lru-cache.json' with { type: 'json' };
import logging from './cases/logging.json' with { type: 'json' };
import elevator from './cases/elevator.json' with { type: 'json' };
import rateLimiter from './cases/rate-limiter.json' with { type: 'json' };
import bookmyshow from './cases/bookmyshow.json' with { type: 'json' };

export const cases = [game, parking, expenses, cache, logging, elevator, rateLimiter, bookmyshow];
export const caseBySlug = Object.fromEntries(cases.map((item) => [item.slug, item]));
export const CASE_STAGES = [
  ['understand', 'Understand'],
  ['model', 'Model'],
  ['implement', 'Implement & test'],
  ['defend', 'Defend'],
];
