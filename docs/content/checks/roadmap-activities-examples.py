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

    def test_log_fixture_has_no_credentials(self):
        event = {'action': 'read', 'outcome': 'denied', 'correlation': 'synthetic-request'}
        forbidden = {'password', 'token', 'cookie', 'secret'}
        self.assertFalse(forbidden & set(event))
        self.assertEqual(event['outcome'], 'denied')


if __name__ == '__main__':
    result = unittest.TextTestRunner(verbosity=1).run(unittest.defaultTestLoader.loadTestsFromTestCase(LocalExamples))
    source = Path(__file__).parents[1] / 'roadmap-activities.json'
    record = {'tests': result.testsRun, 'failures': len(result.failures), 'errors': len(result.errors),
              'activitySha256': hashlib.sha256(source.read_bytes()).hexdigest(),
              'runtime': 'Python standard library and SQLite; synthetic fixtures; no external services',
              'scope': 'Representative contract checks only; not all 272 activities or 44 projects executed'}
    Path(__file__).with_suffix('.results.json').write_text(json.dumps(record, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(record, indent=2))
    raise SystemExit(not result.wasSuccessful())
