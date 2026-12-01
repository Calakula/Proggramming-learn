import { readFileSync, existsSync } from "node:fs";
import { getCourse, lessonFile, type Course } from "./courses";
import type { LessonContent } from "./lesson-types";

export type LessonPage = {
  course: Course; slug: string; title: string; index: number; total: number; content: LessonContent;
  prev?: { slug: string; title: string }; next?: { slug: string; title: string };
};

export function getLesson(courseSlug: string, slug: string): LessonPage | null {
  const course = getCourse(courseSlug);
  if (!course) return null;
  const list = course.modules.flatMap((m) => m.topics).filter((t) => t.lessonSlug).map((t) => ({ slug: t.lessonSlug!, title: t.title }));
  const index = list.findIndex((l) => l.slug === slug);
  if (index < 0) return null;
  const f = lessonFile(courseSlug, slug);
  if (!existsSync(f)) return null;
  const content: LessonContent = JSON.parse(readFileSync(f, "utf-8"));
  return { course, slug, title: list[index].title, index: index + 1, total: list.length, content, prev: list[index - 1], next: list[index + 1] };
}

/** Все пары (курс, урок) для generateStaticParams. */
export const allLessons = () => getCourses().flatMap((c) => c.modules.flatMap((m) => m.topics).filter((t) => t.lessonSlug).map((t) => ({ slug: c.slug, lessonSlug: t.lessonSlug! })));
