import type { Metadata } from "next";
import "../styles/globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Код с нуля — курсы программирования", description: "Изучай HTML, CSS, Python и JavaScript шаг за шагом." };
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><SiteHeader /><main>{children}</main>
        <footer className="mt-24 border-t border-border py-8 text-center text-sm text-muted-foreground">© Код с нуля</footer></body>
    </html>
  );
}
