"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { loadDone, saveDone } from "@/lib/progress";
import { cn } from "@/lib/utils";

type L = { slug: string; title: string };
export function LessonNav({ course, slug, prev, next }: { course: string; slug: string; prev?: L; next?: L }) {
  const [done, setDone] = useState(false);
  useEffect(() => { setDone(loadDone(course, slug)); }, [course, slug]);
  const toggle = () => { saveDone(course, slug, !done); setDone(!done); };
  const base = "inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm transition hover:bg-muted";
  return (
    <div className="mt-12 border-t border-border pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {prev ? <Link href={`/courses/${course}/lessons/${prev.slug}`} className={base}><ArrowLeft className="h-4 w-4" />Предыдущий урок</Link> : <span />}
        <button onClick={toggle} className={cn("inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition",
          done ? "bg-success/15 text-success" : "bg-primary text-primary-foreground hover:opacity-90")}>
          <Check className="h-4 w-4" />{done ? "Пройден — отменить" : "Отметить как пройденный"}</button>
        {next ? <Link href={`/courses/${course}/lessons/${next.slug}`} className={base}>Следующий урок<ArrowRight className="h-4 w-4" /></Link> : <span />}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Прогресс сохраняется в этом браузере.</p>
    </div>
  );
}
