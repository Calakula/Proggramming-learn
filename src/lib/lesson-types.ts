export type Block =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "code"; lang: string; code: string; filename?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "callout"; tone: "tip" | "warning" | "info" | "practice"; text: string };
export type Question = { q: string; options: string[]; correct: number; explain?: string };
export type LessonContent = { summary?: string; blocks: Block[]; questions?: Question[] };
