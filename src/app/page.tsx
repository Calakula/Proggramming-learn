import Link from "next/link";
import { ArrowRight, Layers, Save, Smartphone, Sparkles } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { getCourses } from "@/lib/courses";

const perks = [
  { icon: Layers, title: "Шаг за шагом", text: "Курсы разбиты на короткие темы: теория, примеры, практика." },
  { icon: Sparkles, title: "Понятно с нуля", text: "Простые объяснения без лишних терминов." },
  { icon: Save, title: "Прогресс сохраняется", text: "Отметки о пройденных уроках запоминаются в твоём браузере." },
  { icon: Smartphone, title: "Везде удобно", text: "Работает на компьютере, планшете и телефоне." },
];

export default function Home() {
  const courses = getCourses();
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-20 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Научись программировать <span className="text-primary">с нуля</span></h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Платформа с курсами по HTML, CSS, Python и JavaScript: теория, примеры кода и вопросы для самопроверки.</p>
        <Link href="/courses" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:opacity-90">
          Начать обучение <ArrowRight className="h-4 w-4" /></Link>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-2xl font-semibold">Курсы</h2>
        {courses.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{courses.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
          : <p className="text-muted-foreground">Курсы скоро появятся.</p>}
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-2xl font-semibold">Почему удобно учиться здесь</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: I, title, text }) => (
            <div key={title} className="rounded-lg border border-border p-6"><I className="mb-3 h-6 w-6 text-accent" />
              <h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>))}
        </div>
      </section>
    </>
  );
}
