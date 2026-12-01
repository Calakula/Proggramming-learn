import { existsSync } from "node:fs";
import { join } from "node:path";
import curriculum from "../../content/curriculum.json";

export type Level = "beginner" | "intermediate" | "advanced";
export type Course = {
  slug: string; title: string; description: string; level: Level; estHours: number | null;
  lessonCount: number; modules: { title: string; topics: { title: string; lessonSlug?: string }[] }[];
};

export const LEVEL_LABEL: Record<Level, string> = { beginner: "Начальный", intermediate: "Средний", advanced: "Продвинутый" };

// Программа берётся из content/curriculum.json, уроки — из content/lessons/<курс>/<NN>.json (читается при сборке).
export const lessonFile = (course: string, slug: string) => join(process.cwd(), "content", "lessons", course, `${slug}.json`);

export function getCourses(): Course[] {
  return curriculum.map((c) => {
    let n = 0; // сквозная нумерация уроков внутри курса: 01, 02, ...
    return {
      slug: c.slug, title: c.title, description: c.description, level: c.level as Level, estHours: null,
      lessonCount: c.modules.reduce((k, m) => k + m.topics.length, 0),
      modules: c.modules.map((m) => ({ title: m.title, topics: m.topics.map((t) => {
        const slug = String(++n).padStart(2, "0");
        return { title: t.title, lessonSlug: existsSync(lessonFile(c.slug, slug)) ? slug : undefined };
      }) })),
    };
  });
}
export const getCourse = (slug: string) => getCourses().find((c) => c.slug === slug) ?? null;
