"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
export function CodeBlock({ html, code, lang, filename }: { html: string; code: string; lang: string; filename?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* буфер недоступен */ }
  };
  return (
    <div className="my-5 overflow-hidden rounded-lg border border-border bg-[hsl(224_28%_10%)] text-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-400">
        <span>{filename ?? lang}</span>
        <button onClick={copy} className="flex items-center gap-1 rounded px-2 py-1 transition hover:bg-white/10 hover:text-white">
          {copied ? <><Check className="h-3.5 w-3.5" />Скопировано</> : <><Copy className="h-3.5 w-3.5" />Копировать</>}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 leading-relaxed"><code className="hljs font-mono text-slate-200" dangerouslySetInnerHTML={{ __html: html }} /></pre>
    </div>
  );
}
