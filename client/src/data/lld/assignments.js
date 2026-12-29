import snakeLadder from './assignments/snake-ladder.json' with { type: 'json' };
import expenseTracker from './assignments/expense-tracker.json' with { type: 'json' };
import parkingLot from './assignments/parking-lot.json' with { type: 'json' };
import splitwise from './assignments/splitwise.json' with { type: 'json' };
import kvTtl from './assignments/kv-ttl.json' with { type: 'json' };
import logging from './assignments/logging.json' with { type: 'json' };
import inventory from './assignments/inventory-reservation.json' with { type: 'json' };
import rateLimiter from './assignments/rate-limiter.json' with { type: 'json' };
import scheduler from './assignments/job-scheduler.json' with { type: 'json' };
import pubSub from './assignments/pub-sub.json' with { type: 'json' };

export const assignments = [
  snakeLadder, expenseTracker, parkingLot, splitwise, kvTtl,
  logging, inventory, rateLimiter, scheduler, pubSub,
];

export const assignmentBySlug = Object.fromEntries(assignments.map((item) => [item.slug, item]));
