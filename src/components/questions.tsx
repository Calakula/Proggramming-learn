"use client";
import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Question } from "@/lib/lesson-types";

export function Questions({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const right = questions.filter((q, i) => picked[i] === q.correct).length;
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold">Проверь себя</h2>
      <div className="mt-4 space-y-6">
        {questions.map((q, i) => {
          const p = picked[i], done = p !== undefined;
          return (
            <div key={i} className="rounded-lg border border-border p-5">
              <p className="font-medium">{i + 1}. {q.q}</p>
              <div className="mt-3 grid gap-2">
                {q.options.map((o, j) => (
                  <button key={j} disabled={done} onClick={() => setPicked((s) => ({ ...s, [i]: j }))}
                    className={cn("rounded-md border border-border px-4 py-2 text-left font-mono text-sm transition",
                      !done && "hover:bg-muted",
                      done && j === q.correct && "border-success bg-success/10",
                      done && j === p && j !== q.correct && "border-destructive bg-destructive/10")}>{o}</button>))}
              </div>
              {done && <p className={cn("mt-3 flex items-start gap-2 text-sm", p === q.correct ? "text-success" : "text-destructive")}>
                {p === q.correct ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
                <span>{p === q.correct ? "Верно! " : "Неверно. "}{q.explain}</span></p>}
            </div>);
        })}
      </div>
      {answered === questions.length && <p className="mt-4 font-medium">Результат: {right} из {questions.length}</p>}
      {answered > 0 && <button onClick={() => setPicked({})} className="mt-2 text-sm text-muted-foreground underline">Пройти заново</button>}
    </section>
  );
}
