import { describe, it, expect } from "vitest";
import { createHash } from 'node:crypto';
import { behavioralQuestions, CATEGORIES } from "./behavioralQuestions";

describe("the behavioral question bank", () => {
  it("contains all 65 planned IDs and preserves every original question and teaching field", () => {
    expect(behavioralQuestions).toHaveLength(65);
    const ids = behavioralQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(65);
    for (let i = 1; i <= 65; i++) expect(ids, `id ${i}`).toContain(i);
    expect(ids.every((id) => Number.isInteger(id))).toBe(true);
    const original = behavioralQuestions.filter((question) => question.id <= 50);
    expect(createHash('sha256').update(JSON.stringify(original)).digest('hex'))
      .toBe('d12f42d3fc64ed0b6f963afa804f61c743f9fa8992adb21a15ef38ffb8298d19');
  });

  it("retains all ten categories without imposing an arbitrary equal-size limit", () => {
    expect(CATEGORIES).toHaveLength(10);
    for (const c of CATEGORIES) expect(behavioralQuestions.filter((q) => q.category === c).length, c).toBeGreaterThanOrEqual(5);
    expect(behavioralQuestions.every((q) => CATEGORIES.includes(q.category))).toBe(true);
  });

  it("every question has what the interviewer checks, 4 STAR hints, an example answer and 2 mistakes", () => {
    for (const q of behavioralQuestions) {
      expect(q.question.trim().length, `question ${q.id}`).toBeGreaterThan(10);
      expect(q.checks.trim().length, `checks ${q.id}`).toBeGreaterThan(20);
      expect(q.star, `star ${q.id}`).toHaveLength(4);
      expect(q.star.every((s) => s.trim().length > 5), `star text ${q.id}`).toBe(true);
      expect(q.exampleAnswer.trim().length, `example ${q.id}`).toBeGreaterThan(60);
      expect(q.mistakes, `mistakes ${q.id}`).toHaveLength(2);
      expect(q.mistakes.every((m) => m.trim().length > 10), `mistake text ${q.id}`).toBe(true);
    }
  });

  it("no two questions or example answers are the same", () => {
    expect(new Set(behavioralQuestions.map((q) => q.question)).size).toBe(behavioralQuestions.length);
    expect(new Set(behavioralQuestions.map((q) => q.exampleAnswer)).size).toBe(behavioralQuestions.length);
  });
});
