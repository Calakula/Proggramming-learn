# Код с нуля — платформа курсов программирования

Статический сайт (Next.js + Tailwind), готов к GitHub Pages. Без регистрации и сервера: программа и уроки лежат в `content/`, прогресс («пройден») хранится в браузере.

## Структура
```
content/curriculum.json        — курсы и темы
content/lessons/<курс>/NN.json — уроки (NN — сквозной номер темы в курсе: 01, 02…)
src/app                        — страницы: главная, курсы, курс, урок
```

## Деплой на GitHub Pages
1. Создайте репозиторий на GitHub и загрузите содержимое этой папки в ветку `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Любой push в `main` запускает сборку (`.github/workflows/deploy.yml`) и публикует сайт: `https://<user>.github.io/<repo>/`.
Подпуть `/<repo>` подставляется автоматически.

## Локально
```
npm install
npm run dev          # http://localhost:3000
npm run build        # статика в ./out
```

## Новый урок
Добавьте `content/lessons/<курс>/<NN>.json` (формат — как в `content/lessons/html/06.json`) и запушьте.
