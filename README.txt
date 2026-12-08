ЗЗР: тренажер і пошук (застосунок для iPhone і Android)

Публікація на GitHub Pages (безкоштовно):
1. На github.com: «+» угорі справа -> New repository. Назва, наприклад, zzr-app. Public. Create repository.
2. У новому репозиторії: «uploading an existing file». Розпакуйте архів і перетягніть ВМІСТ папки (index.html, sw.js, .nojekyll, папки finder, trainer, fonts, іконки) у вікно. Commit changes.
3. Settings -> Pages -> Build and deployment: Source = Deploy from a branch; Branch = main, папка / (root); Save.
4. Через 1-2 хвилини адреса буде такою: https://ВАШ-ЛОГІН.github.io/zzr-app/
   Тренажер: .../zzr-app/trainer/   Пошук: .../zzr-app/finder/

Встановлення на iPhone (Safari):
 Відкрийте «Тренажер» або «Пошук» -> «Поділитися» -> «На початковий екран» -> «Додати».
Встановлення на Android (Chrome):
 Відкрийте «Тренажер» або «Пошук» -> меню ⋮ -> «Установити додаток» -> «Установити».
Кожен розділ ставиться окремо зі своєю іконкою. Один раз відкрийте з інтернетом, далі працює офлайн.

Оновлення: у репозиторії Add file -> Upload files -> перетягніть нові файли з тими ж іменами, Commit.
Потім у sw.js змініть CACHE = 'zzr-v51' на 'zzr-v52' (щоб телефони взяли нові файли).
Прогрес навчання зберігається на самому телефоні.
