import module0 from './modules/query-foundations.json' with { type: 'json' };
import module1 from './modules/expressions-null.json' with { type: 'json' };
import module2 from './modules/grouping-aggregation.json' with { type: 'json' };
import module3 from './modules/joins.json' with { type: 'json' };
import module4 from './modules/subqueries-ctes.json' with { type: 'json' };
import module5 from './modules/set-operations.json' with { type: 'json' };
import module6 from './modules/window-functions.json' with { type: 'json' };
import module7 from './modules/recursive-ctes.json' with { type: 'json' };
import module8 from './modules/dates-timezones.json' with { type: 'json' };
import module9 from './modules/query-patterns.json' with { type: 'json' };
import module10 from './modules/safe-data-changes.json' with { type: 'json' };
import module11 from './modules/query-plans-indexes.json' with { type: 'json' };
import module12 from './modules/transactions.json' with { type: 'json' };
import module13 from './modules/safe-schema-changes.json' with { type: 'json' };

// Stable slugs identify lessons; viewing them does not write account progress.
export const modules = [
  module0,
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
];
export const moduleBySlug = Object.fromEntries(modules.map((item) => [item.slug, item]));
