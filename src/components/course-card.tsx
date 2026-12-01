import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { LEVEL_LABEL, type Course } from "@/lib/courses";
import { plural } from "@/lib/utils";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/courses/${course.slug}`}
      className="group flex flex-col rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
      <span className="mb-4 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{LEVEL_LABEL[course.level]}</span>
      <h3 className="text-xl font-semibold">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{course.description}</p>
      <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{course.lessonCount} {plural(course.lessonCount, ["урок", "урока", "уроков"])}</span>
        {course.estHours && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />≈ {course.estHours} ч</span>}
      </div>
    </Link>
  );
}
