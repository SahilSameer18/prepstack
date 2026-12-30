-- PostgreSQL 18 teaching example. Run in ONE fresh psql session.
-- TEMP tables are connection-local; safe replay here lasts only this session.
-- A production adapter needs durable tables, permission checks and retention.
\set ON_ERROR_STOP on
BEGIN;
CREATE TEMP TABLE be_operations (
  account_id text NOT NULL,
  operation text NOT NULL,
  action_key text NOT NULL,
  intent text NOT NULL,
  result jsonb NOT NULL,
  UNIQUE(account_id, operation, action_key)
) ON COMMIT PRESERVE ROWS;
CREATE TEMP TABLE be_orders (
  order_id text PRIMARY KEY,
  account_id text NOT NULL
) ON COMMIT PRESERVE ROWS;
COMMIT;

-- The constant inputs below are invented fixtures, not user interpolation.
BEGIN;
WITH claimed AS (
  INSERT INTO be_operations VALUES
    ('account-a', 'create-order', 'action-1', 'cart-42/version-3', '{"order":"order-7"}')
  ON CONFLICT (account_id, operation, action_key) DO NOTHING
  RETURNING account_id
)
INSERT INTO be_orders SELECT 'order-7', account_id FROM claimed;
COMMIT;

-- A repeated claim cannot create another committed order.
BEGIN;
WITH claimed AS (
  INSERT INTO be_operations VALUES
    ('account-a', 'create-order', 'action-1', 'cart-42/version-3', '{"order":"order-7"}')
  ON CONFLICT (account_id, operation, action_key) DO NOTHING
  RETURNING account_id
)
INSERT INTO be_orders SELECT 'order-8', account_id FROM claimed;
COMMIT;
SELECT count(*) AS expected_one_order FROM be_orders;
-- Read/compare the frozen intent before returning a saved result.
SELECT intent, result FROM be_operations
WHERE account_id='account-a' AND operation='create-order' AND action_key='action-1';
-- No external payment is performed or made atomic by this transaction.
