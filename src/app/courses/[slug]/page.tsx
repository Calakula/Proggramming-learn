import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, Signal } from "lucide-react";
import { LEVEL_LABEL, getCourse, getCourses } from "@/lib/courses";
import { plural } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getCourses().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const c = getCourse((await params).slug);
  return { title: c ? `${c.title} — Код с нуля` : "Курс не найден" };
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  let n = 0;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/courses" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Все курсы</Link>
      <h1 className="text-4xl font-bold">{course.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{course.description}</p>
      <div className="mt-6 flex flex-wrap gap-6 text-sm">
        <span className="flex items-center gap-2"><Signal className="h-4 w-4 text-primary" />{LEVEL_LABEL[course.level]}</span>
        <span className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" />{course.lessonCount} {plural(course.lessonCount, ["урок", "урока", "уроков"])}</span>
        {course.estHours && <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />≈ {course.estHours} ч</span>}
      </div>
      <h2 className="mb-4 mt-12 text-2xl font-semibold">Программа курса</h2>
      <div className="space-y-8">
        {course.modules.map((m) => (
          <section key={m.title}>
            {course.modules.length > 1 && <h3 className="mb-3 font-semibold">{m.title}</h3>}
            <ol className="divide-y divide-border rounded-lg border border-border">
              {m.topics.map((t) => (
                <li key={t.title}>
                  {(() => { n++; const row = (<>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">{n}</span>
                    <span className="flex-1">{t.title}</span>{!t.lessonSlug && <span className="text-xs text-muted-foreground">скоро</span>}</>);
                    return t.lessonSlug
                      ? <Link href={`/courses/${course.slug}/lessons/${t.lessonSlug}`} className="flex items-center gap-4 px-4 py-3 transition hover:bg-muted">{row}</Link>
                      : <div className="flex items-center gap-4 px-4 py-3 text-muted-foreground">{row}</div>; })()}
                </li>))}
            </ol>
          </section>))}
      </div>
    </div>
  );
}
