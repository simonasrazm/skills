import unittest

from verify_replay import check_answer, check_history, check_sources


class ReplayTest(unittest.TestCase):
    def test_request_boundary(self):
        history = [('user', 'Review the draft'), ('assistant', 'Reviewed')]
        question = 'What changed?'
        check_history(history, question, history, question)
        for supplied in (history[:-1], history[::-1], history + [('assistant', 'Later answer')]):
            with self.assertRaises(ValueError):
                check_history(history, question, supplied, question)
        with self.assertRaises(ValueError):
            check_history(history, question, history, question + ' Look again.')

    def test_sources(self):
        allowed = {'guide': 'draft'}
        check_sources(allowed, allowed)
        check_sources(allowed, {})
        for visible in ({'guide': 'published'}, {'new entry': 'listed'}, {'guide': None}):
            with self.assertRaises(ValueError):
                check_sources(allowed, visible)

    def test_answer(self):
        self.assertEqual('answer', check_answer('author', 'author', 'completed', ['progress', 'answer']))
        for actor, status, messages in (('reviewer', 'completed', ['ok']),
                                        ('author', 'failed', ['progress']),
                                        ('author', 'completed', [])):
            with self.assertRaises(ValueError):
                check_answer('author', actor, status, messages)
