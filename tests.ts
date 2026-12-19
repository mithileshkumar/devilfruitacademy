import { courses } from "./data";
export interface Question {
  q: string;
  right: string;
  answers: string[];
  hint: string;
  page?: string;
}
export interface Test {
  id: string;
  title: string;
  kind: string;
  questions: Question[];
}
export function mix<T>(items: T[]) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
import grammar from "./content/grammar.json";
import words from "./content/vocabulary.json";
const vocabulary: Test[] = words.map(({ id, page, title, entries }) => ({
  id,
  title,
  kind: "Vocabulary",
  questions: entries.map(({ q, right, hint }) => ({
    page,
    q,
    right,
    hint,
    answers: [
      right,
      ...mix(entries.map((e) => e.right).filter((s) => s !== right)).slice(
        0,
        3,
      ),
    ],
  })),
}));
export const tests: Test[][] = courses.map((course, i) =>
  i
    ? [
        {
          id: "review" + i,
          title: "N" + (5 - i) + " lesson review",
          kind: "Review",
          questions: course.map((t) => ({ ...t, hint: t.body })),
        },
      ]
    : [...grammar, ...vocabulary],
);
