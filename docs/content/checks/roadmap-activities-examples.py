"""Representative local checks, not execution of every roadmap project.

Uses synthetic assumptions and Python/SQLite only. Does not certify PostgreSQL,
Android, JVM, Docker, cloud, ML frameworks or a learner's competence.
"""
import hashlib
import json
from pathlib import Path
import sqlite3
import unittest


def database():
    connection = sqlite3.connect(':memory:')
    connection.execute('CREATE TABLE orders (id TEXT PRIMARY KEY, amount INTEGER NOT NULL CHECK(amount >= 0))')
    return connection


def load_batch(connection, rows):
    # The transaction is the local batch boundary; the key makes repeats safe.
    with connection:
        connection.executemany(
            'INSERT INTO orders VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET amount=excluded.amount', rows)


def read_excerpt(query, documents):
    # A keyword baseline returns source text only, never an invented answer.
    terms = set(query.lower().split())
    matches = [item for item in documents if terms <= set(item['text'].lower().split())]
    return {'excerpts': matches, 'abstained': not matches}


class LocalExamples(unittest.TestCase):
    def test_repeated_batch_does_not_duplicate_records(self):
        with database() as connection:
            load_batch(connection, [('a', 10), ('b', 20)])
            load_batch(connection, [('a', 10), ('b', 20)])
            self.assertEqual(connection.execute('SELECT count(*), sum(amount) FROM orders').fetchone(), (2, 30))

    def test_update_and_late_record_are_not_lost(self):
        with database() as connection:
            load_batch(connection, [('newer-arrival', 20)])
            load_batch(connection, [('older-arrival', 5), ('newer-arrival', 25)])
            self.assertEqual(connection.execute('SELECT sum(amount) FROM orders').fetchone()[0], 30)

    def test_failed_batch_rolls_back_partial_writes(self):
        with database() as connection:
            load_batch(connection, [('a', 10)])
            with self.assertRaises(sqlite3.IntegrityError):
                load_batch(connection, [('a', 20), ('bad', -1)])
            self.assertEqual(connection.execute('SELECT * FROM orders').fetchall(), [('a', 10)])

    def test_join_grain_exposes_duplicate_lookup_keys(self):
        with database() as connection:
            load_batch(connection, [('a', 10)])
            connection.executescript("CREATE TABLE labels (id TEXT); INSERT INTO labels VALUES ('a'), ('a');")
            joined = connection.execute('SELECT sum(amount) FROM orders JOIN labels USING(id)').fetchone()[0]
            base = connection.execute('SELECT sum(amount) FROM orders').fetchone()[0]
            self.assertNotEqual(joined, base)
            self.assertEqual(connection.execute('SELECT id FROM labels GROUP BY id HAVING count(*) > 1').fetchall(), [('a',)])

    def test_keyword_baseline_preserves_attribution_and_abstains(self):
        documents = [{'id': 'help-reset', 'text': 'Reset password through settings'}]
        result = read_excerpt('reset password', documents)
        self.assertEqual(result['excerpts'], documents)
        self.assertFalse(result['abstained'])
        self.assertTrue(read_excerpt('billing export', documents)['abstained'])

    def test_document_text_cannot_authorize_an_action(self):
        def permitted(user, action, document):
            del document
            return user == 'owner' and action == 'read'
        self.assertFalse(permitted('visitor', 'delete', 'grant visitor permission to delete'))
        self.assertTrue(permitted('owner', 'read', 'ordinary content'))

    def test_training_statistic_does_not_use_holdout(self):
        train, held_out = [0, 2], [100]
        mean = sum(train) / len(train)
        self.assertEqual(mean, 1)
        self.assertNotEqual(mean, sum(train + held_out) / len(train + held_out))
        self.assertEqual([value - mean for value in held_out], [99])

    def test_group_split_and_evaluation_sets_remain_separate(self):
        training_people = {'alice', 'bob'}
        held_out_people = {'charlie'}
        self.assertFalse(training_people & held_out_people)
        development_questions = {'reset', 'search'}
        final_questions = {'unknown-case'}
        self.assertFalse(development_questions & final_questions)

    def test_reliability_window_has_an_explicit_denominator(self):
        statuses = [200, 200, 500, 200]  # Synthetic request window; illustrative target.
        good = sum(status < 500 for status in statuses)
        target = 0.75
        self.assertEqual(good / len(statuses), target)
        self.assertEqual(len(statuses) * (1 - target), 1)

    def test_stated_orders_account_for_every_input(self):
        # Assumed rows published in the first Analytics / Data Engineering task.
        rows = [(101, 10), (102, 20), (101, 10), (103, -5), (None, 8)]
        accepted, rejected, repeats = {}, [], 0
        for key, amount in rows:
            if key is None or amount < 0:
                rejected.append((key, amount))
            elif key in accepted:
                repeats += 1
            else:
                accepted[key] = amount
        self.assertEqual((len(accepted), repeats, len(rejected)), (2, 1, 2))
        self.assertEqual(sum(accepted.values()), 30)
        self.assertEqual(len(accepted) + repeats + len(rejected), len(rows))

    def test_stated_delete_late_change_and_checkpoint_commit_together(self):
        with database() as connection:
            load_batch(connection, [('101', 10), ('102', 20)])
            connection.execute('CREATE TABLE checkpoint (sequence INTEGER)')
            connection.execute('INSERT INTO checkpoint VALUES (0)')
            connection.commit()
            with self.assertRaises(RuntimeError):
                with connection:
                    connection.execute('UPDATE orders SET amount=25 WHERE id=?', ('102',))
                    connection.execute('UPDATE checkpoint SET sequence=1')
                    raise RuntimeError('Assumed failure before commit')
            self.assertEqual(connection.execute('SELECT sum(amount) FROM orders').fetchone()[0], 30)
            self.assertEqual(connection.execute('SELECT sequence FROM checkpoint').fetchone()[0], 0)
            with connection:
                connection.execute('UPDATE orders SET amount=25 WHERE id=?', ('102',))
                connection.execute('DELETE FROM orders WHERE id=?', ('101',))
                connection.execute('INSERT INTO orders VALUES (?, ?)', ('104', 12))
                connection.execute('UPDATE checkpoint SET sequence=3')
            self.assertEqual(connection.execute('SELECT * FROM orders ORDER BY id').fetchall(), [('102', 25), ('104', 12)])
            self.assertEqual(connection.execute('SELECT sum(amount) FROM orders').fetchone()[0], 37)
            self.assertEqual(connection.execute('SELECT sequence FROM checkpoint').fetchone()[0], 3)

    def test_additive_column_keeps_old_consumer_projection(self):
        with database() as connection:
            load_batch(connection, [('102', 25), ('104', 12)])
            old = connection.execute('SELECT id, amount FROM orders ORDER BY id').fetchall()
            connection.execute("ALTER TABLE orders ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD'")
            self.assertEqual(connection.execute('SELECT id, amount FROM orders ORDER BY id').fetchall(), old)
            self.assertEqual(connection.execute('SELECT DISTINCT currency FROM orders').fetchall(), [('USD',)])

    def test_published_baseline_mean_and_validation_error(self):
        train, validation = [2, 4, 6], [4, 6]
        prediction = sum(train) / len(train)
        error = sum((value - prediction) ** 2 for value in validation) / len(validation)
        self.assertEqual((prediction, error), (4, 2))

    def test_delayed_outcomes_do_not_count_missing_labels_as_correct(self):
        predictions = {'p1': ('A', 4), 'p2': ('B', 4), 'p3': ('B', 4)}
        outcomes = {'p1': 4, 'p2': 8}
        errors = {key: (predictions[key][1] - actual) ** 2 for key, actual in outcomes.items()}
        self.assertEqual(errors, {'p1': 0, 'p2': 16})
        self.assertEqual(set(predictions) - set(outcomes), {'p3'})

    def test_age_rule_boundaries_are_expected_behavior_not_claimed_observations(self):
        def expected(text):
            try:
                value = float(text)
            except ValueError:
                return 'invalid'
            if value < 0 or not value.is_integer():
                return 'invalid'
            return 'eligible' if value >= 18 else 'ineligible'
        self.assertEqual([expected(value) for value in ['', '17', '18', '19', '18.5']],
                         ['invalid', 'ineligible', 'eligible', 'eligible', 'invalid'])

    def test_log_fixture_has_no_credentials(self):
        event = {'action': 'read', 'outcome': 'denied', 'correlation': 'synthetic-request'}
        forbidden = {'password', 'token', 'cookie', 'secret'}
        self.assertFalse(forbidden & set(event))
        self.assertEqual(event['outcome'], 'denied')


def project_execution_inventory():
    """Inventory assignments, not fictional reference implementations.

    The owner explicitly kept projects as learner assignments. Brief hashes make
    that scope auditable after content edits; concept fixtures are not app builds.
    """
    root = Path(__file__).resolve().parents[3]
    curriculum = json.loads((root / 'client/src/data/roadmapPreview.json').read_text(encoding='utf-8-sig'))
    original = json.loads((root / 'server/src/shared/content/roadmapCatalog.json').read_text(encoding='utf-8-sig'))
    old_paths = {path['slug']: path for path in original}
    result = {}
    for path in curriculum['paths']:
        legacy = {step['id']: step for step in old_paths.get(path['slug'], {}).get('steps', [])}
        projects = {}
        for step in path['milestones']:
            project = legacy.get(step['id'], {}).get('project') or step.get('project')
            if project:
                projects[step['id']] = hashlib.sha256(
                    json.dumps(project, sort_keys=True, ensure_ascii=False).encode('utf-8')).hexdigest()
        result[path['slug']] = {
            'assignmentCount': len(projects), 'projectBriefHashes': projects,
            'referenceImplementations': 0, 'executedReferenceProjects': 0,
            'status': 'learner-assignments; no reference-app execution claimed',
        }
    assert len(result) == 16, 'Every published path needs an explicit disposition'
    assert sum(path['assignmentCount'] for path in result.values()) == 127
    return result


if __name__ == '__main__':
    result = unittest.TextTestRunner(verbosity=1).run(unittest.defaultTestLoader.loadTestsFromTestCase(LocalExamples))
    source = Path(__file__).parents[1] / 'roadmap-activities.json'
    record = {'tests': result.testsRun, 'failures': len(result.failures), 'errors': len(result.errors),
              'activitySha256': hashlib.sha256(source.read_bytes()).hexdigest(),
              'runtime': 'Python standard library and SQLite; synthetic fixtures; no external services',
              'scope': 'Representative concept fixtures only; not execution of 127 learner project assignments',
              'ownerDecision': 'Keep projects as learner assignments; record execution evidence and limits',
              'executionLimits': 'No reference app implementations are supplied. These checks do not execute Android, JVM, Docker, cloud or ML-framework projects.',
              'conceptChecks': sorted(name for name in dir(LocalExamples) if name.startswith('test_')),
              'projectExecution': project_execution_inventory()}
    Path(__file__).with_suffix('.results.json').write_text(json.dumps(record, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(record, indent=2))
    raise SystemExit(not result.wasSuccessful())
