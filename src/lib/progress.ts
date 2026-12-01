"use client";
// Прогресс хранится в localStorage этого браузера (сервера нет — сайт статический).
const k = (course: string, lesson: string) => `done:${course}:${lesson}`;
export function loadDone(course: string, slug: string): boolean {
  try { return localStorage.getItem(k(course, slug)) === "1"; } catch { return false; }
}
export function saveDone(course: string, slug: string, done: boolean) {
  try { done ? localStorage.setItem(k(course, slug), "1") : localStorage.removeItem(k(course, slug)); } catch {}
}
