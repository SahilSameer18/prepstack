import lessons from '../../data/notesLessons.json';

// Explicit canonical bindings; display order and animation never choose a lesson.
export const notesLessons = lessons;

export function lessonFor(sectionId, topicName) {
  return notesLessons.find(lesson => lesson.sectionId === sectionId && lesson.topicName === topicName);
}
