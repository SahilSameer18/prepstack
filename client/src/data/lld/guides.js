import requirements from './requirements.json' with { type: 'json' };
import entities from './entities-values-invariants.json' with { type: 'json' };
import responsibilities from './responsibilities.json' with { type: 'json' };
import contracts from './contracts.json' with { type: 'json' };
import validation from './validation-errors.json' with { type: 'json' };
import testability from './dependency-injection-testability.json' with { type: 'json' };
import states from './state-machines.json' with { type: 'json' };
import solid from './solid.json' with { type: 'json' };
import patterns from './patterns-tradeoffs.json' with { type: 'json' };
import concurrency from './concurrency.json' with { type: 'json' };
import refactoring from './refactoring.json' with { type: 'json' };
import delivery from './interview-delivery.json' with { type: 'json' };

export const guides = [
  requirements,
  entities,
  responsibilities,
  contracts,
  validation,
  testability,
  states,
  solid,
  patterns,
  concurrency,
  refactoring,
  delivery,
];
export const guideBySlug = Object.fromEntries(guides.map((guide) => [guide.slug, guide]));
