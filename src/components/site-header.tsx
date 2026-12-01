import Link from "next/link";
import { Code2 } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold"><Code2 className="h-5 w-5 text-primary" /><span className="hidden min-[420px]:inline">Код с нуля</span></Link>
        <nav className="flex items-center gap-3 text-sm sm:gap-4">
          <Link href="/courses" className="text-muted-foreground transition hover:text-foreground">Курсы</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
