# Content Saver Extension

Расширение для Google Chrome, позволяющее скачивать основное содержимое веб-страниц в форматах TXT, Markdown и PDF.

## Возможности
- **Чистый контент**: Использует `@mozilla/readability` для удаления рекламы, навигации и лишних блоков.
- **Без медиа**: Автоматически удаляет все изображения, видео и SVG, оставляя только текст и структуру заголовков.
- **Поддержка SPA**: Работает с динамическими сайтами (React, Vue), извлекая текущий контент из DOM.
- **Форматы**:
  - **TXT**: Простой текст.
  - **Markdown**: Конвертация HTML в Markdown с помощью `turndown`.
  - **PDF**: Создание PDF через системный диалог печати (`window.print()`) с поддержкой кириллицы и стилей.
  - **Excel**: Экспорт таблиц (с количеством строк >= 3) в отдельный `.xlsx` файл. Поддерживает как стандартные теги `<table>`, так и div-структуры (например, `product-table`, `table__tbody`).

## Установка

1. **Скачайте код**:
   Склонируйте репозиторий или скачайте архив с кодом.

2. **Загрузите библиотеки**:
   Запустите скрипт установки, чтобы скачать необходимые зависимости (`Readability.js`, `turndown.js`, `jspdf.umd.min.js`, `xlsx.full.min.js`):
   ```bash
   chmod +x scripts/install_libs.sh
   ./scripts/install_libs.sh
   ```
   *Примечание: Если скрипт не работает (например, на Windows), скачайте файлы вручную в папку `libs/`:*
   - [xlsx.full.min.js](https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js)
   - [Readability.js](https://unpkg.com/@mozilla/readability@0.5.0/Readability.js)
   - [turndown.js](https://unpkg.com/turndown/dist/turndown.js)
   - [jspdf.umd.min.js](https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js)

3. **Загрузите в Chrome**:
   - Откройте `chrome://extensions/`.
   - Включите "Режим разработчика" (Developer mode) в правом верхнем углу.
   - Нажмите "Загрузить распакованное расширение" (Load unpacked).
   - Выберите папку с проектом.

## Использование
1. Перейдите на любую статью.
2. Нажмите на иконку расширения.
3. Выберите формат: TXT, Markdown или PDF.

## Структура файлов
- `manifest.json`: Конфигурация расширения (Manifest V3).
- `popup.html` / `popup.js`: Интерфейс всплывающего окна.
- `content.js`: Скрипт, внедряемый на страницу. Выполняет парсинг и скачивание.
- `libs/`: Сторонние библиотеки.
