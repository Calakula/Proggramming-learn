import { CourseCard } from "@/components/course-card";
import { getCourses } from "@/lib/courses";
export const metadata = { title: "Курсы — Код с нуля" };
export default function CoursesPage() {
  const courses = getCourses();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Все курсы</h1>
      <p className="mt-2 text-muted-foreground">Выбери курс и начни с первой темы.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{courses.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
    </div>
  );
}
