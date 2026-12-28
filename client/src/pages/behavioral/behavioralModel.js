import { behavioralQuestions } from '../../data/behavioralQuestions';
import { followUps } from '../../data/behavioralPractice';

export const views = [
  ['questions', 'Questions'], ['stories', 'Story Bank'],
  ['projects', 'Project defense'], ['guide', 'How to answer'],
];

export function readView(value) {
  return views.some(([id]) => id === value) ? value : 'questions';
}

export function findQuestions(search, category) {
  const query = search.trim().toLowerCase();
  return behavioralQuestions.filter((question) => (
    (category === 'All' || question.category === category)
    && [question.question, question.category, ...followUps[question.id]].join(' ').toLowerCase().includes(query)
  ));
}

export const storyFields = [
  ['title', 'Give this story a short name'], ['situation', 'Situation — what was happening?'],
  ['task', 'Task — what was your responsibility?'], ['action', 'Action — what did you do, and why?'],
  ['result', 'Result — what happened?'], ['learning', 'Learning — what would you repeat or change?'],
  ['evidence', 'Evidence — what could support your account?'],
];

export function newStory(id) {
  return { id, context: 'Coursework', competencies: [], ...Object.fromEntries(storyFields.map(([key]) => [key, ''])) };
}

export function storyText(story) {
  return [`Context: ${story.context}`, `Skills shown: ${story.competencies.join(', ') || 'Not selected'}`,
    ...storyFields.map(([key, label]) => `${label}\n${story[key] || '(not written)'}`)].join('\n\n');
}
