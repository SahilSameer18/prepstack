import content from "./practiceContent.json" with { type: "json" };
import catalog from "./practiceCatalog.json" with { type: "json" };

// Generated from one canonical source per exercise; reading saves no progress.
export const exercises = content.exercises;
export const exerciseBySlug = Object.fromEntries(
  exercises.map((item) => [item.slug, item]),
);
export const practiceCasesById = content.cases;
export const practiceCatalog = catalog;
