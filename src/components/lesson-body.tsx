import { Fragment, type ReactNode } from "react";
import hljs from "highlight.js/lib/core";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
import python from "highlight.js/lib/languages/python";
import javascript from "highlight.js/lib/languages/javascript";
import { AlertTriangle, Info, Lightbulb, PenLine } from "lucide-react";
import { CodeBlock } from "./code-block";
import { cn } from "@/lib/utils";
import type { Block } from "@/lib/lesson-types";

hljs.registerLanguage("html", xml); hljs.registerLanguage("css", css);
hljs.registerLanguage("python", python); hljs.registerLanguage("javascript", javascript);

// `код`, **жирный**, *курсив* — без HTML, поэтому вставить разметку через текст нельзя.
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith("`")) return <code key={i} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">{p.slice(1, -1)}</code>;
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const src = (u: string) => (u.startsWith("/") ? base + u : u); // картинки из public/ с учётом подпути GitHub Pages
const tones = {
  tip: { icon: Lightbulb, cls: "border-success/40 bg-success/10", label: "Запомни" },
  info: { icon: Info, cls: "border-primary/40 bg-primary/10", label: "Важно" },
  warning: { icon: AlertTriangle, cls: "border-warning/50 bg-warning/10", label: "Осторожно" },
  practice: { icon: PenLine, cls: "border-accent/40 bg-accent/10", label: "Практика" },
} as const;

export function LessonBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": return <h2 key={i} className="pt-6 text-2xl font-semibold">{b.text}</h2>;
          case "h3": return <h3 key={i} className="pt-4 text-xl font-semibold">{b.text}</h3>;
          case "p": return <p key={i}>{inline(b.text)}</p>;
          case "list": { const L = b.ordered ? "ol" : "ul";
            return <L key={i} className={cn("space-y-1 pl-6", b.ordered ? "list-decimal" : "list-disc")}>{b.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</L>; }
          case "code": {
            const html = hljs.getLanguage(b.lang) ? hljs.highlight(b.code, { language: b.lang }).value : hljs.highlight(b.code, { language: "html" }).value;
            return <CodeBlock key={i} html={html} code={b.code} lang={b.lang} filename={b.filename} />; }
          case "image": return (
            <figure key={i} className="my-5"><img src={src(b.src)} alt={b.alt} loading="lazy" className="mx-auto max-h-96 rounded-lg border border-border" />
              {b.caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption>}</figure>);
          case "callout": { const t = tones[b.tone]; const I = t.icon;
            return <div key={i} className={cn("flex gap-3 rounded-lg border p-4", t.cls)}><I className="mt-0.5 h-5 w-5 shrink-0" />
              <div><div className="text-xs font-semibold uppercase tracking-wide opacity-70">{t.label}</div>{inline(b.text)}</div></div>; }
        }
      })}
    </div>
  );
}
