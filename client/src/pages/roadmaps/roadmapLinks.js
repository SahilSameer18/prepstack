import { sheetTopicPath } from '../../utils/sheetTopicLinks';

// Where the links on a roadmap step go. A step's practice entry is { kind: "notes" | "sheet", target, label }:
//   notes  target "os:os-deadlocks"  -> that notes section
//   sheet  target "blind-75:graph"   -> that exact topic, without changing saved progress
export const practiceLink = (entry) => {
  const [first, second] = entry.target.split(":");
  const path = entry.kind === "notes" ? `/notes/${first}/${second}` : sheetTopicPath(first, second);
  return { path, label: entry.label };
};

// A step's mini-project opens the AI project generator with the stack already filled in
export const projectLink = (project) => `/ai-projects?stack=${encodeURIComponent(project.stack)}`;
