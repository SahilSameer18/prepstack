-- Original invented TEMP data, PostgreSQL 18. Run in one disposable psql session.
\set ON_ERROR_STOP on
CREATE TEMP TABLE demo_orders(id text PRIMARY KEY);
CREATE TEMP TABLE demo_outbox(id text PRIMARY KEY, order_id text REFERENCES demo_orders(id));
CREATE TEMP TABLE demo_inbox(source text, event_id text, PRIMARY KEY(source,event_id));
CREATE TEMP TABLE demo_balance(id text PRIMARY KEY, amount integer NOT NULL);
INSERT INTO demo_balance VALUES ('a',0);
BEGIN;
INSERT INTO demo_orders VALUES ('order-41');
INSERT INTO demo_outbox VALUES ('event-41','order-41');
COMMIT;
-- In a consumer transaction, only the winning unique receipt changes balance.
BEGIN;
WITH accepted AS (
  INSERT INTO demo_inbox VALUES ('orders','event-41')
  ON CONFLICT DO NOTHING RETURNING event_id
)
UPDATE demo_balance SET amount=amount+10 WHERE id='a' AND EXISTS(SELECT 1 FROM accepted);
COMMIT;
BEGIN;
WITH accepted AS (
  INSERT INTO demo_inbox VALUES ('orders','event-41')
  ON CONFLICT DO NOTHING RETURNING event_id
)
UPDATE demo_balance SET amount=amount+10 WHERE id='a' AND EXISTS(SELECT 1 FROM accepted);
COMMIT;
SELECT amount AS expected_ten_after_duplicate FROM demo_balance WHERE id='a';
SELECT count(*) AS expected_one_outbox_event FROM demo_outbox;
-- Closing the session removes only these TEMP tables.
