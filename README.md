# Ks Motionworks — сайт-портфоліо

Статичний сайт без збірки: відкрийте `index.html` або завантажте папку на будь-який хостинг.

## Структура
- `index.html` — сторінка (тексти українською в розмітці)
- `js/site.js` — переклади UA/EN, ціни (`PRICES`), умови, кроки
- `data/works.js` — список робіт
- `media/<id>/` — `full.mp4` (720p), `preview.mp4` (6 с, без звуку), `poster.jpg`
- `media/hero-reel.mp4` — ролик у шапці
- `w/` — сторінки-посилання на роботи (генеруються `tools/make_share_pages.py`, руками не правити)

## Як додати роботу
1. Створити `media/<id>/` з трьома файлами (full.mp4 до 25 МБ, preview.mp4, poster.jpg): `tools/encode_work.sh <оригінал> <id> <0|1 вертикаль> <старт превʼю> <час постера>` — робить усі три, на full.mp4 ставить водяний знак.
2. Додати рядок у `data/works.js` (id, cat, title uk/en, ctx uk/en, dur у секундах, vertical).
3. Запустити `python3 tools/make_share_pages.py` — оновить сторінки `w/<id>.html` (посилання «Поділитися» з прев'ю) і `sitemap.xml`.
4. Залити зміни в GitHub — Cloudflare оновить сайт сам.

## Захист відео
- Усі full.mp4 мають водяний знак KS · ksmotionworks.com (правий нижній кут; винятки: info-demography — правий верхній, info-happiness-europe — нижче, sport-cluster-billiards — по центру внизу).
- У плеєрі немає кнопки «Завантажити» і меню правої кнопки миші. Повністю заборонити збереження відео в браузері неможливо — знак лишається на скачаному файлі.

## Посилання на роботи
- Кнопка «Поділитися» в плеєрі копіює `https://ksmotionworks.com/w/<id>` (на телефоні — системне меню «Поділитися»).
- `w/<id>.html` містить назву й постер для прев'ю в месенджерах і перекидає на `/#w=<id>`, де робота відкривається сама.
- Робота в кількох форматах: поле `formats` у `data/works.js` дає перемикач у плеєрі.

## Публікація (GitHub + Cloudflare Pages)
1. GitHub → New repository `ks-motionworks-site` → завантажити вміст цієї папки.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → обрати репозиторій.
   Build command: порожньо. Output directory: `/`.
3. Custom domains → додати свій домен.

## Google Analytics 4 і згода на cookies
- Один спільний скрипт `js/analytics.js`, підключений у `<head>` кожної сторінки (`index.html`, `privacy.html`, `terms.html`, а сторінки `w/*.html` отримують його з шаблону в `tools/make_share_pages.py`). Нову сторінку створюйте з цим рядком: `<script src="/js/analytics.js" defer></script>` (один раз).
- Ідентифікатор потоку: `G-5PNSFBEBYM` (змінна `GA_ID` на початку файлу). Скрипт Google вантажиться **лише після кліку «Прийняти»**; вибір зберігається в `localStorage` (`ksm-consent`), змінити його можна за посиланням «Налаштування cookies» у футері.
- В аналітику йде адреса сторінки без `?…` і `#…`, реферер лише як домен, без `user_id`; Google Signals і рекламна персоналізація вимкнені.
- **UTM.** Передаються тільки `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, і лише якщо значення пройшло перевірку (`cleanUtm` у `js/analytics.js`): ≤100 символів; літери/цифри/пробіл/`. _ ~ + -`; не схоже на телефон (7+ цифр підряд, у т.ч. довгий числовий `utm_id` буде відкинуто); немає 24+ літер/цифр підряд і не JWT (`eyJ…`). Усе інше в URL (email, token, `fbclid`, `gclid`, `lang` тощо) не передається. Адреса з UTM фіксується при завантаженні скрипта, тож мітки не губляться, коли згоду дають пізніше або коли `history.replaceState` змінює адресу; сторінки `w/…` перенаправляють на `/` зі збереженням query. Зберігайте UTM-посилання без персональних даних у значеннях.
- Якщо відкрито вікно плеєра (`<dialog>`), банер чекає на його закриття (інакше вікно його перекриває).
- **Автоматичні події GA4 (Enhanced measurement).** Вони керуються у властивості GA4, а не в нашому коді; `page_location`/`page_referrer` із `config` діють на всі події, але `link_url` вихідних кліків GA бере з посилання сам. Тому: усі `http(s)`-посилання сайту зараз без `?` і `#` (це перевіряє `tests/analytics.spec.js`); якщо додасте посилання з параметрами — вони потраплять у `link_url`. За бажання вимкніть «Outbound clicks» і «File downloads» у GA4: Admin → Data streams → Enhanced measurement.
- **Тести:** `NODE_PATH=$(npm root -g) node tests/analytics.spec.js` (Playwright; `gtag.js` підміняється заглушкою, у Google нічого не надсилається). Запускайте після будь-яких змін `js/analytics.js`.
- Правила для GA у політиці конфіденційності — розділ 10 у `privacy.html` (UA + EN). Змінюєте поведінку скрипта — оновіть і його.
- CSP на сайті зараз не задана (немає `_headers`, у `wrangler.jsonc` теж). Якщо додасте, для GA потрібні: `script-src https://www.googletagmanager.com`, `connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com`, `img-src https://*.google-analytics.com https://*.googletagmanager.com`. Сторінки `w/*.html` містять інлайн-скрипт перенаправлення (потрібен hash або `'unsafe-inline'`).

## Кейси автоматизації і матеріали, що чекають погодження
- Повні кейси — окрема сторінка `/automation/` (`automation/index.html`), вона рендериться з `CASES` у `js/site.js`; на головній `/#automation` лише три короткі картки з посиланням на неї. Старі посилання `/#case-…` ведуть на `/automation/#case-…`. Скриншоти кейсів — `img/cases/` (копії з закритими шляхами).
- Картка «Мікроновини» у «Роботах» має `"type": "case"`: вона веде не в плеєр, а на кейс `/automation/#case-mikronews`; постер і ролик (MP4 9 с, погоджений для публікації як «Приклад однієї готової новини, 9 с») лежать у `media/ae-mikronews/`. Плеєр відкривається з постера в кейсі, посилання для поширення — `/w/ae-mikronews`.
- Відео ВІТА, які ще не погоджені, лежать у `media/_pending/<id>/` і не потрапляють ні в Git (`.gitignore`), ні на сайт (`.assetsignore`). Там само оригінал скриншота мапи: `media/_pending/cases/`. У даних `data/works.js` вони мають `"pending": true` або `"preview": {...}`.
- Локальний перегляд для погодження: відкрити сайт з `?preview=1` (працює лише на localhost). Після погодження перенести файли в `media/<id>/` (скриншот — в `img/cases/`), прибрати `pending`/`preview`, `previewImg` і рядки `media/_pending` з `.assetsignore` та `.gitignore`, запустити `python tools/make_share_pages.py`.
