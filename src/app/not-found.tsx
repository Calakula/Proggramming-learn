import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Страница не найдена</h1>
      <p className="mt-2 text-muted-foreground">Возможно, урок ещё не опубликован или ссылка устарела.</p>
      <Link href="/courses" className="mt-6 inline-block rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground">К курсам</Link>
    </div>
  );
}
