"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Что-то пошло не так</h1>
      <p className="mt-2 text-muted-foreground">Попробуйте ещё раз. Если ошибка повторяется, сообщите преподавателю.</p>
      <button onClick={reset} className="mt-6 rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground">Повторить</button>
    </div>
  );
}
