// Only public teaching prose belongs in crawlable HTML. Keep self-check answers separate.
export function publicSqlContent(path, modules, exercises = []) {
  const practice = /^\/sql\/practice\/([^/]+)$/.exec(path || '');
  if (practice) {
    const exercise = exercises.find((item) => item.slug === practice[1]);
    if (!exercise) return null;
    return {
      intro: [exercise.task, ...exercise.assumptions],
      heading: 'Your task',
      items: exercise.requirements,
    };
  }
  const match = /^\/sql\/learn\/([^/]+)$/.exec(path || '');
  if (!match) return null;
  const item = modules.find((module) => module.slug === match[1]);
  if (!item) return null;
  return {
    intro: [item.goal, ...item.sections.flatMap((section) => section.paragraphs)],
    heading: 'Topics in this lesson',
    items: item.sections.map((section) => section.title),
  };
}
