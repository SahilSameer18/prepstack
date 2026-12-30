"""Verify Backend examples on the existing disposable PostgreSQL 18 cluster.
Run from repo root: python docs/content/checks/backend-data-check.py
Uses fixed loopback test identity, generated schema and existing libpq loader.
Never reads application env/config or contacts Atlas.
"""
import importlib.util,json,re,uuid,subprocess
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from time import monotonic,sleep
ROOT=Path(__file__).resolve().parents[3]
spec=importlib.util.spec_from_file_location('sql_probe',Path(__file__).with_name('sql-concurrency.py'))
probe=importlib.util.module_from_spec(spec);spec.loader.exec_module(probe)
lib,handle=probe.loader.load_libpq(ROOT/'.tmp/phase31/runtime/pgsql/bin')
sessions=[];created=False
schema='be14_'+uuid.uuid4().hex[:16]
assert re.fullmatch(r'be14_[a-f0-9]{16}',schema)
report={'scope':'Actual PostgreSQL fixtures on isolated loopback only; no provider/production guarantee.','checks':[]}
def check(name,value,expected):
 assert value==expected,(name,value,expected)
 report['checks'].append({'name':name,'actual':value,'status':'passed'})
try:
 for _ in range(3): sessions.append(probe.Session(lib))
 admin,a,b=sessions
 identity=admin.query("SELECT current_database(),current_user,host(inet_server_addr()),inet_server_port()::text")
 assert identity==[['prepstack_sql_learning','prepstack_sql','127.0.0.1','54339']],identity
 version=admin.query('SHOW server_version')[0][0];assert version.startswith('18.'),version
 report['postgresVersion']=version
 admin.query(f'CREATE SCHEMA {schema}');created=True
 for session in sessions:session.query(f'SET search_path TO {schema},pg_catalog')
 admin.query('CREATE TABLE stock(id integer PRIMARY KEY, available integer NOT NULL CHECK(available>=0)); INSERT INTO stock VALUES(1,1); CREATE TABLE reservations(id text PRIMARY KEY,item integer NOT NULL REFERENCES stock(id));')
 a.query('BEGIN');check('first-atomic-reservation',a.query('UPDATE stock SET available=available-1 WHERE id=1 AND available>=1 RETURNING available'),[['0']])
 pid=int(b.query('SELECT pg_backend_pid()')[0][0])
 def contender():
  b.query('BEGIN')
  result=b.query('UPDATE stock SET available=available-1 WHERE id=1 AND available>=1 RETURNING available')
  if result:b.query("INSERT INTO reservations VALUES('b',1)");b.query('COMMIT')
  else:b.query('ROLLBACK')
  return result
 with ThreadPoolExecutor(max_workers=1) as executor:
  future=executor.submit(contender)
  until=monotonic()+4;blocked=False
  while monotonic()<until:
   if admin.query(f"SELECT wait_event_type FROM pg_stat_activity WHERE pid={pid}")==[['Lock']]:blocked=True;break
   sleep(.02)
  assert blocked,'Competing update did not reach observable lock wait'
  a.query("INSERT INTO reservations VALUES('a',1)");a.query('COMMIT')
  check('second-competing-request-rejected',future.result(timeout=6),[])
 check('reservation-invariant',admin.query('SELECT (SELECT available FROM stock),(SELECT count(*) FROM reservations)'),[['0','1']])
 a.query('BEGIN');a.query('UPDATE stock SET available=available+1 WHERE id=1')
 try:a.query("INSERT INTO reservations VALUES('a',1)");raise AssertionError('expected duplicate')
 except probe.SqlError as error:assert error.code=='23505';a.query('ROLLBACK')
 check('failed-business-write-rolls-back-stock',admin.query('SELECT available FROM stock'),[['0']])
 admin.query("CREATE TABLE actions(account text NOT NULL,operation text NOT NULL,action_key text NOT NULL,intent text NOT NULL,result text,UNIQUE(account,operation,action_key)); CREATE TABLE action_orders(id text PRIMARY KEY)")
 a.query('BEGIN')
 a.query("INSERT INTO actions VALUES('a','order','same-key','cart-v3',NULL)")
 a.query("INSERT INTO action_orders VALUES('order-a'); UPDATE actions SET result='order-a' WHERE account='a' AND action_key='same-key'")
 def repeat_action():
  b.query('BEGIN')
  claimed=b.query("INSERT INTO actions VALUES('a','order','same-key','cart-v3',NULL) ON CONFLICT DO NOTHING RETURNING action_key")
  result=b.query("SELECT intent,result FROM actions WHERE account='a' AND operation='order' AND action_key='same-key'")
  b.query('COMMIT')
  return claimed,result
 with ThreadPoolExecutor(max_workers=1) as executor:
  future=executor.submit(repeat_action)
  until=monotonic()+4;blocked=False
  while monotonic()<until:
   if admin.query(f"SELECT wait_event_type FROM pg_stat_activity WHERE pid={pid}")==[['Lock']]:blocked=True;break
   sleep(.02)
  assert blocked,'Duplicate claim did not reach an observable uniqueness wait'
  a.query('COMMIT')
  claimed,replayed=future.result(timeout=6)
  check('concurrent-idempotency-claim-has-one-winner',claimed,[])
  check('duplicate-reads-committed-intent-and-result',replayed,[['cart-v3','order-a']])
 check('idempotency-local-effect-and-record-count',admin.query('SELECT (SELECT count(*) FROM actions),(SELECT count(*) FROM action_orders)'),[['1','1']])
 a.query('BEGIN');a.query("INSERT INTO actions VALUES('a','order','aborted-key','cart-v4',NULL); INSERT INTO action_orders VALUES('order-aborted')");a.query('ROLLBACK')
 check('uncommitted-order-and-action-rollback-together',admin.query("SELECT (SELECT count(*) FROM actions WHERE action_key='aborted-key'),(SELECT count(*) FROM action_orders WHERE id='order-aborted')"),[['0','0']])
 admin.query('CREATE TABLE pages(id integer PRIMARY KEY,created integer NOT NULL); INSERT INTO pages VALUES(3,10),(2,10),(1,9)')
 check('stable-tied-first-page',admin.query('SELECT id FROM pages ORDER BY created DESC,id DESC LIMIT 2'),[['3'],['2']])
 admin.query('INSERT INTO pages VALUES(4,11)')
 check('cursor-after-concurrent-insert',admin.query('SELECT id FROM pages WHERE (created,id)<(10,2) ORDER BY created DESC,id DESC LIMIT 2'),[['1']])
 admin.query("CREATE TABLE profiles(id integer PRIMARY KEY,legacy_name text NOT NULL); INSERT INTO profiles VALUES(1,'Mira'); ALTER TABLE profiles ADD COLUMN display_name text; INSERT INTO profiles(id,legacy_name) VALUES(2,'Ishan'); INSERT INTO profiles VALUES(3,'Noor','Noor')")
 fill="UPDATE profiles SET display_name=legacy_name WHERE display_name IS NULL RETURNING id"
 check('backfill-old-and-new-writers',sorted(admin.query(fill)),[['1'],['2']])
 check('backfill-is-repeatable',admin.query(fill),[])
 check('mixed-version-read-parity',admin.query('SELECT count(*) FROM profiles WHERE COALESCE(display_name,legacy_name)=legacy_name'),[['3']])
 admin.query("ALTER TABLE profiles ADD CONSTRAINT name_present CHECK(display_name IS NOT NULL) NOT VALID")
 try:admin.query("INSERT INTO profiles(id,legacy_name) VALUES(4,'Late')");raise AssertionError('expected new-write constraint')
 except probe.SqlError as error:assert error.code=='23514'
 admin.query('ALTER TABLE profiles VALIDATE CONSTRAINT name_present')
 check('validated-migration-row-count',admin.query('SELECT count(*) FROM profiles'),[['3']])
 admin.query("CREATE TABLE documents(id integer PRIMARY KEY,account text NOT NULL,body text NOT NULL,search tsvector GENERATED ALWAYS AS (to_tsvector('english',body)) STORED); CREATE INDEX documents_search ON documents USING GIN(search); INSERT INTO documents(id,account,body) VALUES(1,'a','Backend engineers run reliable services'),(2,'b','Private backend project')")
 query="SELECT id FROM documents WHERE account='a' AND search @@ plainto_tsquery('english','backend') ORDER BY id"
 check('search-authorised-result',admin.query(query),[['1']])
 check('search-lexeme-variation',admin.query("SELECT id FROM documents WHERE account='a' AND search @@ plainto_tsquery('english','running')"),[['1']])
 admin.query("UPDATE documents SET body='Designing user interfaces' WHERE id=1")
 check('search-generated-column-update',admin.query(query),[])
 admin.query('DELETE FROM documents WHERE id=2')
 check('search-deletion',admin.query("SELECT count(*) FROM documents WHERE search @@ plainto_tsquery('english','backend')"),[['0']])
 admin.query('CREATE TABLE plan_rows(id integer PRIMARY KEY,account integer NOT NULL,created integer NOT NULL); INSERT INTO plan_rows SELECT n,n%30,n FROM generate_series(1,3000) n; ANALYZE plan_rows')
 select='SELECT id,created FROM plan_rows WHERE account=7 ORDER BY created DESC,id DESC LIMIT 5'
 before=admin.query(select);admin.query('CREATE INDEX account_page ON plan_rows(account,created DESC,id DESC); ANALYZE plan_rows')
 check('index-preserves-query-result',admin.query(select),before)
 report['observedPlan']=json.loads(admin.query('EXPLAIN (ANALYZE,BUFFERS,FORMAT JSON) '+select)[0][0])
 assert report['observedPlan'][0]['Plan']['Actual Rows']==5
 report['checks'].append({'name':'actual-plan-executed-on-labelled-3000-row-fixture','status':'passed','actualRows':5})
 # Verify the shipped 14.1 SQL itself, not a rewritten equivalent.
 result=subprocess.run([str(ROOT/'.tmp/phase31/runtime/pgsql/bin/psql.exe'),'-X','-d',probe.DSN.decode(),'-f',str(ROOT/'docs/content/backend/local-order.sql')],capture_output=True,text=True)
 assert result.returncode==0,result.stderr
 assert 'expected_one_order' in result.stdout
 report['downloadedSqlOutput']=result.stdout
 report['checks'].append({'name':'actual-local-order-sql-executed','status':'passed'})
finally:
 try:
  for session in sessions:
   try: session.query('ROLLBACK')
   except Exception: pass
  if created:
   # Only the exact schema generated by this invocation in the verified test DB.
   sessions[0].query(f'DROP SCHEMA {schema} CASCADE')
 finally:
  for session in sessions: session.close()
 report['cleanup']='Removed only this invocation generated schema; no application data touched.'
Path(__file__).with_name('backend-data-output.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
print(f"PASS {len(report['checks'])} real PostgreSQL checks on {report['postgresVersion']}; generated schema cleaned.")
