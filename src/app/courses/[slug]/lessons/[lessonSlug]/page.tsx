import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { allLessons, getLesson } from "@/lib/lessons";
import { LessonBody } from "@/components/lesson-body";
import { Questions } from "@/components/questions";
import { LessonNav } from "@/components/lesson-nav";

type Props = { params: Promise<{ slug: string; lessonSlug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allLessons();

export async function generateMetadata({ params }: Props) {
  const { slug, lessonSlug } = await params;
  const l = getLesson(slug, lessonSlug);
  return { title: l ? `${l.title} — ${l.course.title}` : "Урок не найден" };
}

export default async function LessonPage({ params }: Props) {
  const { slug, lessonSlug } = await params;
  const l = getLesson(slug, lessonSlug);
  if (!l) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href={`/courses/${slug}`} className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />{l.course.title} · урок {l.index} из {l.total}</Link>
      <h1 className="text-4xl font-bold">{l.title}</h1>
      {l.content.summary && <p className="mt-3 text-lg text-muted-foreground">{l.content.summary}</p>}
      <div className="mt-8"><LessonBody blocks={l.content.blocks} /></div>
      {!!l.content.questions?.length && <Questions questions={l.content.questions} />}
      <LessonNav course={slug} slug={lessonSlug} prev={l.prev} next={l.next} />
    </article>
  );
}
