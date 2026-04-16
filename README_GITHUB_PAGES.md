# FullScreenMario — Ultra Simple GitHub Pages Build

Это максимально простая сборка именно под GitHub Pages.

Что внутри:
- `index.html` сразу ведёт в `mario-modern.html`
- `.nojekyll` чтобы Pages не ломал файлы
- `404.html` для простого редиректа
- `src-modern/*.mjs` для современного запуска
- `maps-modern.js` чтобы убрать зависимость от старого XHR

Как использовать:
1. Создай пустой репозиторий на GitHub.
2. Загрузи в него всё содержимое этой папки.
3. Включи GitHub Pages:
   - Settings
   - Pages
   - Deploy from branch
   - Branch: main
   - Folder: /(root)
4. Подожди, пока GitHub даст ссылку.
5. Открывай сайт по https://...

Что сохранено:
- та же игра FullScreenMario
- те же уровни
- те же враги
- та же физика
- тот же gameplay

Важно:
- запускать надо именно через GitHub Pages, не через file://
