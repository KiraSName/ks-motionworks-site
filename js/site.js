(function () {
  'use strict';

  /* ——— тексти двома мовами ——— */
  var T = {
    uk: {
      'doc.title': 'Ks Motionworks — моушн-дизайн, відео та автоматизація After Effects',
      'nav.works': 'Роботи', 'nav.cases': 'Кейси автоматизації', 'nav.prices': 'Послуги й ціни', 'nav.about': 'Про мене', 'nav.contact': 'Контакти',
      'hero.h1': 'Графіка для ефіру, реклами та соцмереж. І скрипти, які збирають її за вас.',
      'hero.lead': 'Роблю заставки, інфографіку, анімацію логотипів і рекламні ролики. Автоматизую After Effects, щоб титри, таблиці й мапи оновлювалися з даних, а не вручну.',
      'cta.telegram': 'Написати в Telegram', 'cta.works': 'Дивитися роботи',
      'lt.name': 'Кирило Селіверстов', 'lt.role': 'Моушн-дизайнер, автоматизація After Effects',
      'reel.pause': 'Пауза', 'reel.play': 'Відтворити',
      'works.h2': 'Роботи', 'works.lead': 'Натисніть на роботу, щоб подивитися її повністю.',
      'cat.all': 'Усі', 'cat.motion': 'Заставки й моушн', 'cat.infographics': 'Інфографіка й карти',
      'cat.video': 'Відео й реклама', 'cat.creatives': 'Рекламні креативи', 'cat.automation': 'Автоматизація AE', 'cat.experiments': 'Експерименти',
      'cases.h2': 'Автоматизація After Effects: чотири кейси',
      'cases.teaser': 'Коротко про чотири кейси. Повні описи, скриншоти й демо — на окремій сторінці.',
      'cases.all': 'Усі кейси автоматизації', 'case.more': 'Докладніше', 'auto.title': 'Автоматизація After Effects: чотири кейси — Ks Motionworks',
      'cases.lead': 'Від підготовлених матеріалів до готового випуску: що автоматизовано, що перевіряє оператор і який результат.',
      'case.manual': 'Що автоматизували', 'case.steps': 'Етапи', 'case.check': 'Що перевіряє оператор', 'case.result': 'Результат',
      'case.watch': 'Дивитися ролик', 'case.zoom': 'Збільшити', 'case.full': 'Повний приклад випуску · 2:31', 'case.tool': 'Пов’язаний інструмент',
      'cases.cta': 'Обговорити автоматизацію вашого випуску',
      'prices.h2': 'Послуги й ціни',
      'prices.lead': 'Ціни стартові. Точну суму й термін називаю після короткого брифу або перегляду вашого проєкту.',
      'steps.h3': 'Як проходить замовлення',
      'hourly.h3': 'Погодинна робота', 'terms.h3': 'Умови співпраці',
      'cur.note': 'Ціни в доларах — округлений орієнтир, приблизно 45 грн за $1. Точну валюту й суму фіксуємо під час погодження проєкту.',
      'about.h2': 'Про мене',
      'about.p1': 'Я Кирило Селіверстов, моушн-дизайнер телеканалу ВІТА у Вінниці. Створюю ефірну графіку, інфографіку й карти. Для задач, які редакція повторює щодня, розробляю шаблони та скрипти: вони збирають прогноз, титри або мапу з підготовлених матеріалів, а команда перевіряє результат перед ефіром.',
      'about.since': 'З 2023 року працюю моушн-дизайнером на телеканалі ВІТА.',
      'about.help': 'Допомагаю телеканалам і продакшнам автоматизувати повторювану графіку й можу почати з одного випуску в їхньому оформленні.',
      'about.free': 'Окремо від роботи на каналі беру фриланс-замовлення, зокрема через Fiverr: корпоративні ролики, реклама, шаблони MOGRT, локалізація відео.',
      'about.p2': 'Під брендом KS Motionworks розробляю автоматизацію під процеси телеканалів і продакшнів. У власній роботі впроваджую інтеграції через MCP для роботи з After Effects і Premiere Pro та тестую нові інструменти для відеовиробництва.',
      'facts.tools': 'Інструменти', 'facts.tools.v': 'After Effects, Premiere Pro, Illustrator, Photoshop, Blender, Cinema 4D, JSX / ExtendScript, MCP. Тестую HyperFrames: процедурна анімація й експорт з прозорістю', 'facts.langs': 'Мови роботи', 'facts.langs.v': 'Українська, англійська письмово',
      'facts.where': 'Де працюю', 'facts.where.v': 'Вінниця, віддалено з будь-яким містом і країною',
      'contact.h2': 'Розкажіть, що потрібно зробити',
      'contact.lead': 'Напишіть кілька речень про задачу, хронометраж і термін. Відповім з оцінкою вартості.',
      'links.tg': 'Telegram-канал', 'links.tggroup': 'Telegram-група з роботами', 'links.yt': 'Showreel на YouTube', 'links.ytch': 'YouTube-канал',
      'foot.note': 'Усі роботи на сайті виконані Кирилом Селіверстовим.',
      'foot.privacy': 'Політика конфіденційності', 'foot.terms': 'Умови використання',
      'player.close': 'Закрити', 'player.format': 'Формат', 'player.share': 'Поділитися', 'player.copied': 'Посилання скопійовано', 'sec': 'с', 'min': 'хв'
    },
    en: {
      'doc.title': 'Ks Motionworks — motion design, video and After Effects automation',
      'nav.works': 'Work', 'nav.cases': 'Automation cases', 'nav.prices': 'Services & prices', 'nav.about': 'About', 'nav.contact': 'Contact',
      'hero.h1': 'Graphics for broadcast, ads and social. And scripts that build them for you.',
      'hero.lead': 'I make openers, infographics, logo animations and ad videos. I automate After Effects so titles, tables and maps update from data instead of by hand.',
      'cta.telegram': 'Message me on Telegram', 'cta.works': 'See the work',
      'lt.name': 'Kyrylo Seliverstov', 'lt.role': 'Motion designer, After Effects automation',
      'reel.pause': 'Pause', 'reel.play': 'Play',
      'works.h2': 'Work', 'works.lead': 'Click a piece to see it in full.',
      'cat.all': 'All', 'cat.motion': 'Openers & motion', 'cat.infographics': 'Infographics & maps',
      'cat.video': 'Video & ads', 'cat.creatives': 'Ad creatives', 'cat.automation': 'AE automation', 'cat.experiments': 'Experiments',
      'cases.h2': 'After Effects automation: four cases',
      'cases.teaser': 'A short look at four cases. Full descriptions, screenshots and demos are on a separate page.',
      'cases.all': 'All automation cases', 'case.more': 'Read more', 'auto.title': 'After Effects automation: four cases — Ks Motionworks',
      'cases.lead': 'From prepared materials to a finished episode: what was automated, what the operator checks and the result.',
      'case.manual': 'What was automated', 'case.steps': 'Stages', 'case.check': 'What the operator checks', 'case.result': 'Result',
      'case.watch': 'Watch the video', 'case.zoom': 'Enlarge', 'case.full': 'Full example episode · 2:31', 'case.tool': 'Linked tool',
      'cases.cta': 'Discuss automating your broadcast',
      'prices.h2': 'Services & prices',
      'prices.lead': 'These are starting prices. I give an exact quote and deadline after a short brief or a look at your project.',
      'steps.h3': 'How an order goes',
      'hourly.h3': 'Hourly work', 'terms.h3': 'Terms',
      'cur.note': 'Prices in hryvnias are the base; dollar prices are a rounded guide at about 45 UAH per $1. The exact currency and amount are fixed when we agree on the project.',
      'about.h2': 'About me',
      'about.p1': 'I’m Kyrylo Seliverstov, a motion designer at the Vita TV channel in Vinnytsia. I create broadcast graphics, infographics and maps. For tasks the newsroom repeats every day, I build templates and scripts that put together a forecast, titles or a map from prepared materials, and the team checks the result before air.',
      'about.since': 'Since 2023 I’ve been working as a motion designer at the Vita TV channel.',
      'about.help': 'I help TV channels and production companies automate repetitive graphics, and I can start with a single episode in their own look.',
      'about.free': 'Separately from my work at the channel, I take freelance orders, including through Fiverr: corporate videos, ads, MOGRT templates and video localization.',
      'about.p2': 'Under the KS Motionworks brand I develop automation for the processes of TV channels and production companies. In my own work I implement MCP integrations for working with After Effects and Premiere Pro, and I test new tools for video production.',
      'facts.tools': 'Tools', 'facts.tools.v': 'After Effects, Premiere Pro, Illustrator, Photoshop, Blender, Cinema 4D, JSX / ExtendScript, MCP. Testing HyperFrames: procedural animation and export with transparency', 'facts.langs': 'Working languages', 'facts.langs.v': 'Ukrainian, written English',
      'facts.where': 'Where I work', 'facts.where.v': 'Vinnytsia, Ukraine. Remote with any city or country',
      'contact.h2': 'Tell me what you need made',
      'contact.lead': 'Send a few sentences about the task, the running time and the deadline. I’ll reply with a quote.',
      'links.tg': 'Telegram channel', 'links.tggroup': 'Telegram group with work', 'links.yt': 'Showreel on YouTube', 'links.ytch': 'YouTube channel',
      'foot.note': 'All work on this site was made by Kyrylo Seliverstov.',
      'foot.privacy': 'Privacy Policy', 'foot.terms': 'Terms of Service',
      'player.close': 'Close', 'player.format': 'Format', 'player.share': 'Share', 'player.copied': 'Link copied', 'sec': 's', 'min': 'min'
    }
  };

  /* ——— ціни з прайсу 2026 ———
     рядок: [назва uk, назва en, грн, $, суфікс]
     грн/$ — число («від …») або рядок (показується як є); суфікс: 'm' = за хвилину, 'h' = за годину */
  var PRICES = [
    { uk: 'Анімація та motion graphics', en: 'Animation & motion graphics',
      nuk: 'Для реклами, соцмереж, YouTube, корпоративних та broadcast-проєктів.',
      nen: 'For ads, social media, YouTube, corporate and broadcast projects.',
      rows: [
        ['Проста анімація готового логотипу', 'Simple animation of a ready logo', 1500, 35],
        ['Індивідуальна 2D-анімація логотипу', 'Custom 2D logo animation', 3000, 70],
        ['Складна / premium-анімація логотипу', 'Complex / premium logo animation', 5500, 125],
        ['Intro / Outro', 'Intro / Outro', 2500, 55],
        ['Комплект Intro + Outro', 'Intro + Outro set', 4000, 90],
        ['Анімований титр / Lower Third', 'Animated title / lower third', 700, 15],
        ['Пакет із 5 титрів', 'Pack of 5 titles', 2500, 55],
        ['Анімована інфографіка', 'Animated infographic', 2500, 55],
        ['Анімація карти / маршруту', 'Map / route animation', 2500, 55],
        ['Motion Design ролик до 15 секунд', 'Motion design video up to 15 seconds', 3000, 70],
        ['Motion Design ролик до 30 секунд', 'Motion design video up to 30 seconds', 5000, 110],
        ['Motion Design ролик до 60 секунд', 'Motion design video up to 60 seconds', 8000, 180],
        ['Lottie-анімація', 'Lottie animation', 1500, 35],
        ['Проста 3D-анімація / інтеграція 3D', 'Simple 3D animation / 3D integration', 3000, 70],
        ['Адаптація готового шаблону After Effects', 'Adapting a ready After Effects template', 1500, 35],
        ['Створення власного шаблону After Effects', 'Building a custom After Effects template', 4000, 90]
      ],
      fuk: 'У вартість входить базова анімація, збірка сцени та експорт. Складний дизайн з нуля, 3D, платні assets і додаткові формати оцінюються окремо.',
      fen: 'The price covers basic animation, scene assembly and export. Complex design from scratch, 3D, paid assets and extra formats are quoted separately.' },
    { uk: 'Відеомонтаж', en: 'Video editing',
      nuk: 'Від швидкого контенту для соцмереж до рекламних роликів з активним motion design.',
      nen: 'From quick social content to ad videos with heavy motion design.',
      rows: [
        ['Reel / Shorts / TikTok до 60 секунд', 'Reel / Shorts / TikTok up to 60 seconds', 1200, 30],
        ['Reel з активним motion design', 'Reel with heavy motion design', 2500, 55],
        ['Рекламний ролик до 15 секунд', 'Ad video up to 15 seconds', 2000, 45],
        ['Рекламний ролик до 30 секунд', 'Ad video up to 30 seconds', 3500, 80],
        ['Рекламний ролик до 60 секунд', 'Ad video up to 60 seconds', 5500, 125],
        ['Відео 5–10 хвилин', 'Video 5–10 minutes', 2500, 55],
        ['Відео 10–20 хвилин', 'Video 10–20 minutes', 4500, 100],
        ['Монтаж інтерв’ю / подкасту', 'Interview / podcast edit', 2500, 55],
        ['Чистка та базова обробка аудіо', 'Audio cleanup and basic processing', 500, 12],
        ['Пошук музики, фото, відеоматеріалів', 'Sourcing music, photos, footage', 500, 12]
      ] },
    { uk: 'Рекламні креативи та дизайн', en: 'Ad creatives & design',
      nuk: 'Статичні банери, сторіс і візуали для реклами.',
      nen: 'Static banners, stories and ad visuals.',
      rows: [
        ['Статичний рекламний креатив', 'Static ad creative', 700, 15],
        ['3 варіанти креативу', '3 creative variants', 1800, 40],
        ['Адаптація під додатковий формат', 'Adapting to an extra format', '250–400 грн', '$6–10'],
        ['Інфографіка / data visual', 'Infographic / data visual', 1000, 25],
        ['AI + Photoshop композиція', 'AI + Photoshop composite', 1000, 25],
        ['AI-зображення для реклами з обробкою', 'AI image for ads with retouching', 800, 20]
      ] },
    { uk: 'Переклад, субтитри та AI-озвучка', en: 'Translation, subtitles & AI dubbing',
      nuk: 'Повний цикл локалізації відео: від тексту до готового синхронізованого ролика. Ціна за хвилину відео.',
      nen: 'Full video localization: from text to a finished, synced video. Price per minute of video.',
      rows: [
        ['AI-озвучка, 1 голос, готовий текст', 'AI voice-over, 1 voice, ready script', 270, 6, 'm'],
        ['AI-озвучка + синхронізація з відео', 'AI voice-over + sync to video', 360, 8, 'm'],
        ['Складна озвучка / декілька спікерів', 'Complex voice-over / several speakers', 450, 10, 'm'],
        ['Додатковий спікер', 'Additional speaker', '+450 грн', '+$10'],
        ['Транскрибація', 'Transcription', 90, 2, 'm'],
        ['Переклад / адаптація тексту', 'Translation / text adaptation', 135, 3, 'm'],
        ['Субтитри + таймінг', 'Subtitles + timing', 135, 3, 'm'],
        ['Повна локалізація відео', 'Full video localization', 540, 12, 'm'],
        ['Складна багатоголосна локалізація', 'Complex multi-voice localization', 675, 15, 'm'],
        ['Lip-sync', 'Lip-sync', 'окремий розрахунок', 'custom quote']
      ],
      fuk: 'Приклад: 29 хв × $10/хв = $290, плюс 7 додаткових спікерів × $10 = $70. Разом $360 без lip-sync. Платні AI-сервіси, великі обсяги voice credits, нетипова кількість перегенерацій і складний вихідний звук можуть рахуватися окремо.',
      fen: 'Example: 29 min × $10/min = $290, plus 7 extra speakers × $10 = $70. Total $360 without lip-sync. Paid AI services, large voice-credit volumes, unusual numbers of regenerations and difficult source audio may be billed separately.' },
    { uk: 'Автоматизація After Effects', en: 'After Effects automation',
      nuk: 'Expressions, скрипти та production pipeline: менше ручної роботи, швидший випуск, менше помилок.',
      nen: 'Expressions, scripts and production pipelines: less manual work, faster output, fewer mistakes.',
      rows: [
        ['Простий expression', 'Simple expression', 500, 12],
        ['Система expressions / контролерів', 'Expression / controller system', 1500, 35],
        ['Автоматизація існуючого AE-проєкту', 'Automating an existing AE project', 2000, 45],
        ['Простий JSX / ExtendScript', 'Simple JSX / ExtendScript', 1500, 35],
        ['Скрипт з інтерфейсом', 'Script with a UI', 3500, 80],
        ['Автоматизація через CSV / JSON', 'Automation from CSV / JSON', 4500, 100],
        ['Автозаміна фото, текстів, відео', 'Auto-replacing photos, text, video', 3000, 70],
        ['Автоматична генерація композицій', 'Automatic comp generation', 4000, 90],
        ['Автоматизація великого production pipeline', 'Automating a large production pipeline', 8000, 180],
        ['Оптимізація існуючого шаблону', 'Optimizing an existing template', 2000, 45],
        ['Пошук і виправлення помилок у скрипті', 'Script debugging and fixes', 1000, 25],
        ['Власний інструмент / панель для AE', 'Custom AE tool / panel', 8000, 180],
        ['Технічна консультація After Effects', 'After Effects technical consulting', 1000, 25, 'h']
      ],
      fuk: 'Автоматизація оцінюється не за кількістю рядків коду, а за логікою системи, кількістю нестандартних випадків і обсягом ручної роботи, яку вона замінює.',
      fen: 'Automation is priced not by lines of code but by the system’s logic, the number of edge cases and the amount of manual work it replaces.' }
  ];
  var HOURLY = [
    ['Моушн', 'Motion', 700, 16], ['Монтаж', 'Editing', 600, 14],
    ['Технічна робота в AE', 'Technical AE work', 800, 18], ['Автоматизація', 'Automation', 1000, 25]
  ];
  var TERMS = [
    ['1 500 грн / $35', '1,500 UAH / $35', 'Мінімальне замовлення', 'Minimum order'],
    ['2 раунди', '2 rounds', 'невеликих правок входять у ціну', 'of small revisions included'],
    ['+30%', '+30%', 'терміново, до 24 годин', 'rush, within 24 hours'],
    ['+50%', '+50%', 'робота день у день', 'same-day work'],
    ['+20%', '+20%', 'вихідний проєкт, якщо не входить у ТЗ', 'source project, if not in the brief'],
    ['Окремо', 'Extra', 'платні стоки, музика, шрифти, AI- і voice-кредити', 'paid stock, music, fonts, AI and voice credits'],
    ['Від 5 проєктів', '5+ projects', 'на місяць — індивідуальний тариф', 'a month get an individual rate'],
    ['Пакетом', 'As a package', 'великий обсяг оцінюю етапами', 'large volumes quoted in stages']
  ];
  var STEPS = [
    ['Бриф', 'Brief', 'Ви описуєте задачу й надсилаєте матеріали або приклади.', 'You describe the task and send materials or references.'],
    ['Оцінка', 'Quote', 'Називаю вартість і термін, фіксуємо їх у договорі. Роботу починаю після авансу 50% (великі проєкти оплачуються етапами), фінальні файли передаю після повної оплати.', 'I name the price and deadline, and we fix both in a contract. Work starts after a 50% advance (large projects are paid in stages), and final files are delivered after full payment.'],
    ['Чернетка', 'Draft', 'Показую першу версію, ви даєте правки.', 'I show a first version and you give feedback.'],
    ['Фінал', 'Delivery', 'Отримуєте готові файли в потрібних форматах.', 'You get final files in the formats you need.']
  ];
  var CATS = ['all', 'motion', 'infographics', 'video', 'creatives', 'automation', 'experiments'];

  var lang = 'uk', cat = 'all';
  var $ = function (s) { return document.querySelector(s); };
  // ?preview=1 — локальний перегляд матеріалів, що чекають погодження (media/_pending/..., див. README)
  var PREVIEW = /[?&]preview=1(&|$)/.test(location.search) && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var ROOT = document.documentElement.getAttribute('data-root') || '';
  function base(x) { return ROOT + (x.dir || 'media/' + x.id); }
  function eff(w) { return PREVIEW && w.preview ? Object.assign({}, w, w.preview) : w; }
  function shown() { return WORKS.filter(function (w) { return !w.pending || PREVIEW; }).map(eff); }
  function byId(id) { return shown().filter(function (w) { return w.id === id; })[0]; }
  function L(o) { return typeof o === 'string' ? o : (o && (o[lang] || o.uk)) || ''; }
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  function t(k) { return (T[lang] && T[lang][k]) || T.uk[k] || k; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function money(uah, usd, suf) {
    if (typeof uah === 'string') return lang === 'uk' ? uah : usd;
    var s = suf === 'm' ? (lang === 'uk' ? '/хв' : '/min') : suf === 'h' ? (lang === 'uk' ? '/год' : '/h') : '';
    var from = suf === 'h' ? '' : (lang === 'uk' ? 'від ' : 'from ');
    if (lang === 'uk') return from + String(uah).replace(/\B(?=(\d{3})+$)/g, ' ') + ' грн' + s;
    return from + '$' + usd + s;
  }
  // відео без кнопки «Завантажити» і без меню правої кнопки
  function guard(v) {
    v.setAttribute('controlsList', 'nodownload');
    v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    return v;
  }
  function dur(sec) {
    if (sec < 60) return sec + ' ' + t('sec');
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }

  /* ——— роботи ——— */
  function renderFilters() {
    var box = $('#filters'); if (!box) return; box.textContent = '';
    CATS.forEach(function (c) {
      var all = shown();
      var n = c === 'all' ? all.length : all.filter(function (w) { return w.cat === c; }).length;
      if (!n) return;
      var b = el('button', null, t('cat.' + c)); b.type = 'button';
      b.setAttribute('aria-pressed', String(c === cat));
      b.appendChild(el('span', 'count', n));
      b.addEventListener('click', function () { cat = c; renderFilters(); renderGrid(); });
      box.appendChild(b);
    });
  }
  function renderGrid() {
    var grid = $('#grid'); if (!grid) return; grid.textContent = '';
    shown().filter(function (w) { return cat === 'all' || w.cat === cat; }).forEach(function (w) {
      var isImg = w.type === 'image', isCase = w.type === 'case';
      var b = isCase ? el('a', 'tile') : el('button', 'tile' + (w.square ? ' is-square' : w.vertical ? ' is-vertical' : ''));
      if (isCase) b.href = w.href; else b.type = 'button';
      var m = el('span', 'tile-media');
      var img = el('img'); img.src = base(w) + (isImg ? '/poster.webp' : '/poster.jpg'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      m.appendChild(img);
      if (!isImg) m.appendChild(el('span', 'tile-dur', dur(w.dur)));
      b.appendChild(m);
      b.appendChild(el('span', 'tile-title', w.title[lang] || w.title.uk));
      b.appendChild(el('span', 'tile-ctx', w.ctx[lang] || w.ctx.uk));
      var pv = null;
      b.addEventListener('pointerenter', function (e) {
        if (isImg || isCase || e.pointerType !== 'mouse' || pv) return;
        pv = guard(el('video')); pv.muted = true; pv.loop = true; pv.playsInline = true; pv.src = base(w) + '/preview.mp4';
        m.insertBefore(pv, m.lastChild); var p = pv.play(); if (p && p.catch) p.catch(function () {});
      });
      b.addEventListener('pointerleave', function () { if (pv) { pv.remove(); pv = null; } });
      if (!isCase) b.addEventListener('click', function () { openPlayer(w); });
      grid.appendChild(b);
    });
  }

  /* ——— плеєр ——— */
  var player = $('#player'), stage = $('#playerStage'), shareBtn = $('#playerShare'), current = null;
  // opts.autoplay === false — без автозапуску (кейси на телефоні); opts.format — id формату, з якого почати
  function openPlayer(w, opts) {
    opts = opts || {};
    var auto = opts.autoplay !== false;
    var fmts = (w.formats || []).filter(function (f) { return !f.pending || PREVIEW; });
    current = w; shareBtn.hidden = false;
    stage.textContent = '';
    if (w.type === 'image') {
      var im = el('img'); im.src = base(w) + '/image.webp'; im.alt = w.title[lang] || w.title.uk;
      stage.appendChild(im);
    } else if (fmts.length > 1) {
      // одна робота в кількох форматах (16:9 / 9:16): перемикач над відео
      var sw = el('div', 'player-formats'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', t('player.format'));
      var box = el('div', 'player-video');
      var show = function (f) {
        box.textContent = '';
        var fv = guard(el('video')); fv.controls = true; fv.playsInline = true; fv.autoplay = auto; fv.preload = 'metadata';
        fv.poster = base(f) + '/poster.jpg'; fv.src = base(f) + '/full.mp4';
        box.appendChild(fv);
        Array.prototype.forEach.call(sw.children, function (x) { x.setAttribute('aria-pressed', String(x.dataset.id === f.id)); });
      };
      fmts.forEach(function (f) {
        var fb = el('button', null, L(f.label)); fb.type = 'button'; fb.dataset.id = f.id;
        fb.addEventListener('click', function () { show(f); });
        sw.appendChild(fb);
      });
      stage.appendChild(sw); stage.appendChild(box);
      show(fmts.filter(function (f) { return f.id === opts.format; })[0] || fmts[0]);
    } else {
      var v = guard(el('video')); v.controls = true; v.playsInline = true; v.autoplay = auto; v.preload = 'metadata';
      v.poster = base(w) + '/poster.jpg'; v.src = base(w) + '/full.mp4';
      stage.appendChild(v);
    }
    $('#playerTitle').textContent = w.title[lang] || w.title.uk;
    $('#playerCtx').textContent = w.ctx[lang] || w.ctx.uk;
    shareBtn.textContent = t('player.share');
    try { history.replaceState(null, '', location.pathname + location.search + '#w=' + w.id); } catch (e) {}
    if (player.showModal) { if (!player.open) player.showModal(); } else player.setAttribute('open', '');
  }
  player.addEventListener('close', function () {
    stage.textContent = ''; current = null;
    try { if (/^#w=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  });

  /* ——— поділитися роботою: посилання ksmotionworks.com/w/<id> з прев'ю ——— */
  function copyText(s) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(s);
    return new Promise(function (ok, fail) {
      var ta = el('textarea'); ta.value = s; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      player.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      ta.remove();
    });
  }
  shareBtn.addEventListener('click', function () {
    if (!current) return;
    var url = location.origin + '/w/' + current.id + (lang === 'en' ? '?lang=en' : '');
    var title = current.title[lang] || current.title.uk;
    var done = function () {
      shareBtn.textContent = t('player.copied');
      setTimeout(function () { shareBtn.textContent = t('player.share'); }, 2200);
    };
    if (navigator.share && coarse) {
      navigator.share({ title: title + ' — Ks Motionworks', url: url }).catch(function () {});
    } else {
      copyText(url).then(done, function () { window.open(url, '_blank', 'noopener'); });
    }
  });
  player.addEventListener('click', function (e) { if (e.target === player) player.close(); });

  /* ——— кейси автоматизації ———
     Постер і ролик беруться з роботи за id (data/works.js), скриншоти — з img/cases/.
     Матеріали, що чекають погодження (pending), у відкритому доступі замінює нейтральна картка;
     локально їх видно з ?preview=1. */
  var CASES = [
    { id: 'douvahy', work: 'ae-douvagy-map',
      title: { uk: '«До уваги вінничан»: мапа й інформаційні блоки з DOCX і WAV', en: '“Do Uvahy Vinnychan”: a map and info blocks from DOCX and WAV' },
      ctx: { uk: 'Телеканал ВІТА', en: 'Vita TV channel' },
      ctxNew: { uk: ' · ролик близько 59 с', en: ' · video of about 59 s' },
      short: { uk: 'Мапа з адресами та інформаційні блоки з документа DOCX і WAV-начитки.', en: 'A map with addresses and information blocks from a DOCX and a WAV voice-over.' },
      manual: { uk: 'Складання мапи з адресами та інформаційних блоків із документа DOCX і затвердженої WAV-начитки, а також підготовка таймінгів за маркерами начитки.',
                en: 'Building the map with addresses and the information blocks from a DOCX and the approved WAV voice-over, plus preparing timings from the voice-over markers.' },
      steps: [
        { img: 'douvahy-1-panel', w: 699, h: 1015,
          t: { uk: 'DOCX з адресами й затверджена WAV-начитка', en: 'DOCX with addresses and the approved WAV voice-over' },
          d: { uk: 'У панелі в After Effects обирають папку проєкту, документ DOCX і WAV-начитку. Окремий прапорець вмикає розпізнавання мовлення для підготовки таймінгів.',
               en: 'In the After Effects panel the operator picks the project folder, the DOCX and the WAV voice-over. A separate checkbox turns on speech recognition to prepare timings.' },
          alt: { uk: 'Панель After Effects: вибір папки проєкту, документа DOCX і WAV-начитки', en: 'After Effects panel: choosing the project folder, the DOCX and the WAV voice-over' } },
        { mock: 'comp', previewImg: 'media/_pending/cases/douvahy-2-comp.webp',
          t: { uk: 'Складання мапи та інформаційних блоків', en: 'Building the map and information blocks' },
          d: { uk: 'Скрипт створює в After Effects мапу з позначеними адресами та інформаційні картки. Камера й блоки керуються маркерами на доріжці начитки.',
               en: 'The script builds a map with marked addresses and information cards in After Effects. The camera and the blocks are driven by markers on the voice-over track.' },
          alt: { uk: 'Схематичний нейтральний приклад: інформаційна картка й мапа з позначеними адресами', en: 'A schematic, neutral example: an information card and a map with marked addresses' } }
      ],
      check: [
        { uk: 'Чи збігаються адреси на мапі й у картках з документом DOCX.', en: 'Whether the addresses on the map and in the cards match the DOCX.' },
        { uk: 'Адреси, для яких скрипт не знайшов однозначного контуру будинку.', en: 'Addresses for which the script found no unambiguous building outline.' },
        { uk: 'Таймінги маркерів начитки, які скрипт позначив для ручної перевірки.', en: 'Voice-over marker timings that the script flagged for a manual check.' }
      ],
      result: { uk: 'Готовий ролик: мапа й інформаційні блоки зібрані з підготовлених матеріалів, адреси й таймінги перевіряє оператор. Редактор адрес лишається окремим пов’язаним інструментом.',
                en: 'A finished video: the map and information blocks are assembled from prepared materials, and the operator checks addresses and timings. The address editor stays a separate, linked tool.' },
      tool: { work: 'ae-street-editor', label: { uk: 'Редактор вулиць і будинків', en: 'Street and building editor' } } },
    { id: 'mikronews', work: 'ae-mikronews',
      neutral: { t: { uk: 'Мікроновини', en: 'Micronews' }, d: { uk: 'Текст + фото → композиції в After Effects', en: 'Script + photos → After Effects comps' } },
      title: { uk: '«Мікроновини»: композиції з тексту й фото', en: '“Micronews”: compositions from a script and photos' },
      ctx: { uk: 'Телеканал ВІТА', en: 'Vita TV channel' },
      posterCaption: { uk: 'Приклад однієї готової новини, 9 с', en: 'Example of one finished news item, 9 sec' },
      short: { uk: 'Композиції з тексту новин і фото, поставлені в чергу рендеру.', en: 'Compositions from news text and photos, placed in the render queue.' },
      manual: { uk: 'Створення композицій із тексту новин і фото: скрипт зіставляє ключові слова із зображеннями й ставить композиції в чергу рендеру.',
                en: 'Creating compositions from the news text and photos: the script matches keywords to images and puts the compositions in the render queue.' },
      steps: [
        { doc: [[{ uk: 'місто', en: 'city' }, { uk: 'Приклад короткого тексту першої новини.', en: 'Sample short text of the first news item.' }],
                [{ uk: 'парк', en: 'park' }, { uk: 'Приклад короткого тексту другої новини.', en: 'Sample short text of the second news item.' }],
                [{ uk: 'школа', en: 'school' }, { uk: 'Приклад короткого тексту третьої новини.', en: 'Sample short text of the third news item.' }]],
          t: { uk: 'Текст новин: ключове слово в дужках', en: 'News text: a keyword in brackets' },
          d: { uk: 'Нейтральний приклад: на початку кожної новини в дужках стоїть ключове слово, за яким скрипт підбирає фото.',
               en: 'A neutral example: each news item starts with a keyword in brackets, which the script uses to pick a photo.' } },
        { img: 'mikronews-2-mapping', w: 438, h: 590,
          t: { uk: 'Діалог зіставлення зображень', en: 'Image matching dialog' },
          d: { uk: 'Скрипт показує, яке фото підібрано до кожної новини, позначає схожі збіги й попереджає про фото без новини.',
               en: 'The script shows which photo was matched to each news item, marks close matches and warns about a photo with no news item.' },
          alt: { uk: 'Діалог After Effects: десять пар «ключове слово → зображення» і запит «Продовжити?»', en: 'After Effects dialog: ten “keyword → image” pairs and a “Continue?” prompt' } },
        { img: 'mikronews-3-summary', w: 566, h: 374,
          t: { uk: 'Підсумок: композиції в черзі', en: 'Summary: compositions in the queue' },
          d: { uk: 'Створено 10 композицій, усі 10 у черзі рендеру. Сам рендер скрипт не запускає.',
               en: '10 compositions created, all 10 in the render queue. The script does not start the render itself.' },
          alt: { uk: 'Повідомлення After Effects: створено 10 композицій, у черзі рендеру 10, рендер не запущено', en: 'After Effects message: 10 compositions created, 10 in the render queue, render not started' } }
      ],
      check: [
        { uk: 'Чи кожне фото відповідає своїй новині, зокрема збіги з позначкою «схоже».', en: 'Whether every photo fits its news item, including matches marked “similar”.' },
        { uk: 'Застереження про фото без новини.', en: 'The warning about a photo with no news item.' },
        { uk: 'Підтверджує зіставлення й сам запускає рендер.', en: 'Confirms the matching and starts the render personally.' }
      ],
      result: { uk: 'Десять композицій створено й поставлено в чергу, рендер запускає оператор.',
                en: 'Ten compositions are created and queued, and the operator starts the render.' } },
    { id: 'weather', work: 'ae-weather',
      title: { uk: 'Прогноз погоди: таблиця, начитка й черга рендеру', en: 'Weather forecast: spreadsheet, voice-over and render queue' },
      ctx: { uk: 'Телеканал ВІТА · чинне демо 20 с', en: 'Vita TV channel · the existing 20 s demo' },
      short: { uk: 'Таблиці прогнозу й WAV за датою, аудіомаркери та черга Adobe Media Encoder.', en: 'Forecast spreadsheets and WAV by date, audio markers and the Adobe Media Encoder queue.' },
      manual: { uk: 'Зіставлення таблиць прогнозу (CSV) і WAV-начитки за датою, підготовка аудіомаркерів і передача випусків у чергу Adobe Media Encoder.',
                en: 'Matching forecast spreadsheets (CSV) and WAV voice-overs by date, preparing audio markers and sending the episodes to the Adobe Media Encoder queue.' },
      steps: [
        { img: 'pogoda-1-table', w: 1492, h: 607,
          t: { uk: 'Таблиця прогнозу', en: 'Forecast spreadsheet' },
          d: { uk: 'Регіони, температури, іконки погоди та дата випуску в одній таблиці.', en: 'Regions, temperatures, weather icons and the episode date in one spreadsheet.' },
          alt: { uk: 'Таблиця: регіони, температури, іконки погоди, місяць і день', en: 'Spreadsheet: regions, temperatures, weather icons, month and day' } },
        { img: 'pogoda-2-panel', w: 653, h: 578,
          t: { uk: 'Зіставлення CSV і WAV за датою', en: 'Matching CSV and WAV by date' },
          d: { uk: 'Панель у After Effects зіставляє CSV і WAV за датою та готує аудіомаркери. Пари видно до запуску.',
               en: 'The After Effects panel matches CSV and WAV files by date and prepares the audio markers. The pairs are visible before the run.' },
          alt: { uk: 'Панель пакетної автоматизації: списки CSV і WAV та три пари за датами', en: 'Batch automation panel: CSV and WAV lists and three date pairs' } },
        { img: 'pogoda-3-ame', w: 950, h: 310,
          t: { uk: 'Черга Adobe Media Encoder', en: 'Adobe Media Encoder queue' },
          d: { uk: 'Три випуски передано в Adobe Media Encoder; усі три в черзі мають статус Done.', en: 'Three episodes were sent to Adobe Media Encoder; all three show the Done status in the queue.' },
          alt: { uk: 'Черга Adobe Media Encoder: три випуски зі статусом Done', en: 'Adobe Media Encoder queue: three episodes with the Done status' } }
      ],
      check: [
        { uk: 'Чи правильно зіставлено дати CSV і WAV у списку пар.', en: 'Whether the CSV and WAV dates are matched correctly in the pair list.' },
        { uk: 'Дані в таблиці: регіони, температури, іконки.', en: 'The data in the spreadsheet: regions, temperatures, icons.' },
        { uk: 'Готові випуски перед ефіром.', en: 'The finished episodes before air.' }
      ],
      result: { uk: 'Три випуски зі статусом Done в черзі Adobe Media Encoder. Чинне 20-секундне демо збережено.',
                en: 'Three episodes with the Done status in the Adobe Media Encoder queue. The existing 20 s demo is kept.' },
      fullFormat: 'ae-weather-full' },
    { id: 'sarajevo', work: 'ae-template-sarajevo-1914',
      title: { uk: '«Сараєво 1914»: шаблон After Effects з відео-референсу', en: '“Sarajevo 1914”: an After Effects template from a reference video' },
      ctx: { uk: 'Тестове завдання · зібрано в After Effects через MCP з Claude', en: 'Test assignment · built in After Effects through MCP with Claude' },
      posterCaption: { uk: 'До / після, 55 с', en: 'Before / after, 55 sec' },
      short: { uk: 'Графіку з 13-секундного відео повторено в After Effects і зібрано в шаблон з полями.', en: 'Graphics from a 13-second video rebuilt in After Effects and packed into a template with fields.' },
      manual: { uk: 'Повторення графіки з відео-референсу: сцени, рух і таймінг. Потім шаблон, у якому імена, дату, фото й колір пензля змінюють у полях, без переробки анімації.',
                en: 'Rebuilding the graphics from a reference video: scenes, motion and timing. Then a template where the names, date, photo and brush colour are changed in fields, without redoing the animation.' },
      steps: [
        { img: 'sarajevo-1-before-after', w: 1280, h: 520,
          t: { uk: 'Референс і відтворена сцена', en: 'The reference and the rebuilt scene' },
          d: { uk: 'Ліворуч кадр 13-секундного референсу, праворуч та сама сцена, зібрана в After Effects: той самий рух і таймінг.',
               en: 'On the left, a frame of the 13-second reference; on the right, the same scene rebuilt in After Effects: the same motion and timing.' },
          alt: { uk: 'Кадр «до / після»: фото на старій картці в референсі й у відтвореній сцені', en: 'A before / after frame: a photo on an old card in the reference and in the rebuilt scene' } },
        { img: 'sarajevo-2-ae', w: 1600, h: 900,
          t: { uk: 'Збірка в After Effects через MCP', en: 'Built in After Effects through MCP' },
          d: { uk: 'Композиції сцен, шари й ключі створено командами Claude через MCP-сервер After Effects. Праворуч унизу видно панель агента.',
               en: 'The scene compositions, layers and keyframes were created by Claude commands through the After Effects MCP server. The agent panel is visible at the bottom right.' },
          alt: { uk: 'Вікно After Effects: сцена з револьвером і портретом, шкала часу з маркерами, панель MCP-агента', en: 'After Effects window: a scene with a revolver and a portrait, a timeline with markers, the MCP agent panel' } },
        { img: 'sarajevo-3-fields', w: 1280, h: 720,
          t: { uk: 'Шість полів шаблону', en: 'Six template fields' },
          d: { uk: 'Три рядки тексту, примітка з датою, фото й колір пензля. Анімація лишається тією самою, змінюється лише вміст.',
               en: 'Three text lines, a date note, a photo and the brush colour. The animation stays the same; only the content changes.' },
          alt: { uk: 'Сцена з написами GAVRILO і ПРИНЦИП поруч зі списком полів шаблону', en: 'A scene with the titles GAVRILO and PRINCIP next to the list of template fields' } }
      ],
      check: [
        { uk: 'Рух і таймінг: кадри шаблону поруч із кадрами референсу.', en: 'Motion and timing: template frames next to the reference frames.' },
        { uk: 'Довгі імена: чи вміщаються в мазок пензля (наприклад, «Франц Фердинанд» у два рядки).', en: 'Long names: whether they fit in the brush stroke (for example, “Franz Ferdinand” on two lines).' },
        { uk: 'Нове фото: кадрування під картку.', en: 'A new photo: its framing on the card.' }
      ],
      result: { uk: 'Прев’ю 13 с у таймінгу референсу й шаблон After Effects із шістьма полями. У плеєрі є ролик «до / після», прев’ю і запис роботи в After Effects.',
                en: 'A 13-second preview in the reference timing and an After Effects template with six fields. The player has the before / after video, the preview and a recording of the work in After Effects.' },
      links: [{ format: 'ae-template-sarajevo-1914-screen', label: { uk: 'Запис роботи в After Effects', en: 'Recording of the work in After Effects' } }] }
  ];

  // нейтральна схема замість скриншота композиції: вигадані адреси, жодних кадрів і даних ВІТА
  function compMock() {
    var u = lang === 'uk';
    var a = u ? ['вул. Приклад, 1', 'вул. Зразкова, 2', 'вул. Тестова, 3'] : ['Sample St, 1', 'Example St, 2', 'Test St, 3'];
    var head = u ? 'ІНФОРМАЦІЙНА КАРТКА' : 'INFORMATION CARD', foot = u ? 'Довідкова інформація' : 'Reference info', tag = u ? 'Схематичний приклад' : 'Schematic example';
    return '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" font-family="Onest,system-ui,sans-serif">' +
      '<rect width="640" height="360" fill="#0B1640"/>' +
      '<rect x="22" y="22" width="188" height="296" rx="10" fill="#13225E" stroke="#2B3D85"/>' +
      '<rect x="22" y="22" width="188" height="6" rx="3" fill="#FFD23F"/>' +
      '<text x="38" y="58" font-size="13" font-weight="700" fill="#FFD23F">' + head + '</text>' +
      '<rect x="36" y="74" width="160" height="116" rx="6" fill="#F1F3FA"/>' +
      a.map(function (x, i) { return '<text x="46" y="' + (100 + i * 26) + '" font-size="13" fill="#0B1640">' + x + '</text>'; }).join('') +
      '<rect x="36" y="204" width="160" height="96" rx="6" fill="#0B1640" stroke="#2B3D85"/>' +
      '<text x="46" y="230" font-size="12" fill="#AEB9E0">' + foot + '</text>' +
      '<text x="46" y="262" font-size="18" font-weight="700" fill="#fff">00-00</text>' +
      '<rect x="226" y="22" width="392" height="296" rx="10" fill="#E6EBDD"/>' +
      '<path d="M226 250 C300 200 340 260 410 190 S520 120 618 150" fill="none" stroke="#9CC3D9" stroke-width="16" stroke-linecap="round"/>' +
      '<g stroke="#fff" stroke-width="5" fill="none"><path d="M250 60 L600 300"/><path d="M226 150 L618 120"/><path d="M420 22 L470 318"/></g>' +
      '<g stroke="#C9CFBF" stroke-width="2"><path d="M226 100 H618 M226 200 H618 M226 280 H618 M330 22 V318 M530 22 V318"/></g>' +
      '<g fill="none" stroke="#D33" stroke-width="2" stroke-dasharray="4 3"><rect x="300" y="86" width="26" height="26"/><rect x="440" y="168" width="26" height="26"/><rect x="540" y="232" width="26" height="26"/></g>' +
      a.map(function (x, i) { var p = [[262, 70], [402, 150], [502, 214]][i]; return '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + (x.length * 7 + 14) + '" height="20" rx="3" fill="#0B1640"/><text x="' + (p[0] + 7) + '" y="' + (p[1] + 14) + '" font-size="11" fill="#fff">' + x + '</text>'; }).join('') +
      '<text x="238" y="308" font-size="11" font-style="italic" fill="#44507E">' + tag + '</text></svg>';
  }
  // нейтральна схема «текст → фото» для картки «Мікроновини» (без кадрів, логотипів і звуку ВІТА)
  function casePoster() {
    var u = lang === 'uk', a = u ? ['(місто) Приклад новини', '(парк) Приклад новини', '(школа) Приклад новини'] : ['(city) Sample news item', '(park) Sample news item', '(school) Sample news item'];
    var ph = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="150" height="96" rx="8" fill="#13225E" stroke="#2B3D85"/><circle cx="' + (x + 38) + '" cy="' + (y + 32) + '" r="11" fill="#FFD23F"/><path d="M' + (x + 10) + ' ' + (y + 86) + ' L' + (x + 62) + ' ' + (y + 48) + ' L' + (x + 96) + ' ' + (y + 72) + ' L' + (x + 118) + ' ' + (y + 56) + ' L' + (x + 140) + ' ' + (y + 86) + ' Z" fill="#2B3D85"/>'; };
    return '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" font-family="Onest,system-ui,sans-serif" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="640" height="360" fill="#0F1D56"/><rect x="0" y="0" width="10" height="360" fill="#FFD23F"/>' +
      '<rect x="40" y="52" width="250" height="256" rx="10" fill="#fff"/>' +
      a.map(function (x, i) { return '<text x="58" y="' + (110 + i * 64) + '" font-size="15" font-weight="700" fill="#0B1640">' + x.split(' ')[0] + '</text><rect x="58" y="' + (122 + i * 64) + '" width="200" height="7" rx="3" fill="#C9CFE6"/><rect x="58" y="' + (136 + i * 64) + '" width="150" height="7" rx="3" fill="#C9CFE6"/>'; }).join('') +
      '<path d="M306 180 H350 M338 168 L352 180 L338 192" stroke="#FFD23F" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      ph(372, 24) + ph(372, 132) + ph(372, 240) + '</svg>';
  }
  function openShot(src, alt, title) {
    current = null; shareBtn.hidden = true; stage.textContent = '';
    var im = el('img'); im.src = src; im.alt = alt; stage.appendChild(im);
    $('#playerTitle').textContent = title; $('#playerCtx').textContent = alt;
    if (player.showModal) { if (!player.open) player.showModal(); } else player.setAttribute('open', '');
  }
  // коротка версія для головної: три картки з посиланням на /automation/
  function renderCaseCards() {
    var box = $('#caseCards'); if (!box) return; box.textContent = '';
    CASES.forEach(function (c, i) {
      var w = byId(c.work);
      var a = el('a', 'case-card'); a.href = '/automation/#case-' + c.id;
      var m = el('span', 'case-card-media');
      if (w) { var im = el('img'); im.src = base(w) + '/poster.jpg'; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; m.appendChild(im); }
      else m.innerHTML = casePoster();
      a.appendChild(m);
      a.appendChild(el('span', 'case-no', '0' + (i + 1)));
      a.appendChild(el('span', 'case-card-title', L(c.title)));
      a.appendChild(el('span', 'case-card-short', L(c.short)));
      a.appendChild(el('span', 'case-card-more', t('case.more') + ' →'));
      box.appendChild(a);
    });
  }
  function renderCases() {
    var box = $('#caseList'); if (!box) return; box.textContent = '';
    CASES.forEach(function (c, i) {
      var w = byId(c.work), title = L(c.title);
      var art = el('article', 'case'); art.id = 'case-' + c.id;
      var top = el('div', 'case-top');
      var head = el('div', 'case-head');
      head.appendChild(el('span', 'case-no', '0' + (i + 1)));
      head.appendChild(el('h3', null, title));
      head.appendChild(el('p', 'case-ctx', L(c.ctx) + (PREVIEW && c.ctxNew ? L(c.ctxNew) : '')));
      top.appendChild(head);
      // постер і фінальний ролик
      var pw;
      if (w) {
        pw = el('button', 'case-poster' + (w.vertical ? ' is-vertical' : '')); pw.type = 'button';
        pw.setAttribute('aria-label', t('case.watch') + ': ' + title);
        var pi = el('img'); pi.src = base(w) + '/poster.jpg'; pi.alt = ''; pi.loading = 'lazy'; pi.decoding = 'async';
        pw.appendChild(pi); pw.appendChild(el('span', 'case-play', '▶'));
        pw.appendChild(el('span', 'tile-dur', dur(w.dur)));
        pw.addEventListener('click', function () { openPlayer(w, { autoplay: !coarse }); });
      } else {
        pw = el('div', 'case-poster is-neutral');
        pw.appendChild(el('b', null, L(c.neutral.t))); pw.appendChild(el('span', null, L(c.neutral.d)));
      }
      var media = el('div', 'case-media'); media.appendChild(pw);
      if (w && c.posterCaption) media.appendChild(el('p', 'case-caption', L(c.posterCaption)));
      top.appendChild(media);
      var man = el('div', 'case-manual');
      man.appendChild(el('h4', null, t('case.manual'))); man.appendChild(el('p', null, L(c.manual)));
      top.appendChild(man);
      art.appendChild(top);
      // етапи
      var ol = el('ol', 'case-steps'); ol.setAttribute('aria-label', t('case.steps'));
      c.steps.forEach(function (st) {
        var li = el('li', 'case-step'), fig = el('figure');
        var src = st.img ? ROOT + 'img/cases/' + st.img + '.webp' : (PREVIEW && st.previewImg ? ROOT + st.previewImg : '');
        if (src) {
          var b = el('button', 'shot'); b.type = 'button'; b.title = t('case.zoom');
          var im = el('img'); im.src = src; im.alt = L(st.alt); im.loading = 'lazy'; im.decoding = 'async';
          if (st.w) { im.width = st.w; im.height = st.h; }
          b.appendChild(im); b.addEventListener('click', function () { openShot(im.src, L(st.alt), L(st.t)); });
          fig.appendChild(b);
        } else if (st.mock) {
          var cm = el('div', 'comp-mock'); cm.setAttribute('role', 'img'); cm.setAttribute('aria-label', L(st.alt));
          cm.innerHTML = compMock(); // власна статична розмітка, без зовнішніх даних
          fig.appendChild(cm);
        } else {
          var doc = el('div', 'doc-mock'); doc.setAttribute('role', 'img'); doc.setAttribute('aria-label', L(st.t));
          st.doc.forEach(function (r) { var p = el('p'); p.appendChild(el('b', null, '(' + L(r[0]) + ') ')); p.appendChild(document.createTextNode(L(r[1]))); doc.appendChild(p); });
          fig.appendChild(doc);
        }
        var fc = el('figcaption'); fc.appendChild(el('b', null, L(st.t))); fc.appendChild(el('span', null, L(st.d)));
        fig.appendChild(fc); li.appendChild(fig); ol.appendChild(li);
      });
      art.appendChild(ol);
      // що перевіряє оператор + результат
      var foot = el('div', 'case-foot');
      var ck = el('div', 'case-check'); ck.appendChild(el('h4', null, t('case.check')));
      var ul = el('ul'); c.check.forEach(function (x) { ul.appendChild(el('li', null, L(x))); }); ck.appendChild(ul);
      var rs = el('div', 'case-result'); rs.appendChild(el('h4', null, t('case.result'))); rs.appendChild(el('p', null, L(c.result) + (PREVIEW && c.resultNew ? L(c.resultNew) : '')));
      var acts = el('div', 'case-acts');
      var tw = c.tool && byId(c.tool.work);
      if (tw) {
        var tb = el('button', 'case-link', t('case.tool') + ': ' + L(c.tool.label) + ' →'); tb.type = 'button';
        tb.addEventListener('click', function () { openPlayer(tw, { autoplay: !coarse }); }); acts.appendChild(tb);
      }
      if (w && c.fullFormat && (w.formats || []).some(function (f) { return f.id === c.fullFormat; }) && PREVIEW) {
        var fb = el('button', 'case-link', t('case.full') + ' →'); fb.type = 'button';
        fb.addEventListener('click', function () { openPlayer(w, { format: c.fullFormat, autoplay: !coarse }); }); acts.appendChild(fb);
      }
      (c.links || []).forEach(function (lk) {
        if (!w || !(w.formats || []).some(function (f) { return f.id === lk.format; })) return;
        var lb = el('button', 'case-link', L(lk.label) + ' →'); lb.type = 'button';
        lb.addEventListener('click', function () { openPlayer(w, { format: lk.format, autoplay: !coarse }); }); acts.appendChild(lb);
      });
      if (acts.childNodes.length) rs.appendChild(acts);
      foot.appendChild(ck); foot.appendChild(rs); art.appendChild(foot);
      box.appendChild(art);
    });
  }

  /* ——— ціни, умови, кроки ——— */
  function renderPrices() {
    var box = $('#priceGroups'); if (!box) return; box.textContent = '';
    PRICES.forEach(function (g) {
      var d = el('div', 'pg'); d.appendChild(el('h3', null, g[lang]));
      d.appendChild(el('p', null, lang === 'uk' ? g.nuk : g.nen));
      var ul = el('ul');
      g.rows.forEach(function (r) {
        var li = el('li'); li.appendChild(el('span', null, lang === 'uk' ? r[0] : r[1]));
        li.appendChild(el('b', null, money(r[2], r[3], r[4]))); ul.appendChild(li);
      });
      d.appendChild(ul);
      if (g.fuk) d.appendChild(el('p', 'pg-note', lang === 'uk' ? g.fuk : g.fen));
      box.appendChild(d);
    });
    var hb = $('#hourly'); hb.textContent = '';
    HOURLY.forEach(function (x) {
      var li = el('li'); li.appendChild(el('span', null, lang === 'uk' ? x[0] : x[1]));
      li.appendChild(el('b', null, lang === 'uk' ? String(x[2]).replace(/\B(?=(\d{3})+$)/g, ' ') + ' грн' : '$' + x[3]));
      li.appendChild(el('small', null, lang === 'uk' ? '$' + x[3] + ' / год' : String(x[2]).replace(/\B(?=(\d{3})+$)/g, ',') + ' UAH / h'));
      hb.appendChild(li);
    });
    var tb = $('#terms'); tb.textContent = '';
    TERMS.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, lang === 'uk' ? x[0] : x[1])); li.appendChild(el('span', null, lang === 'uk' ? x[2] : x[3])); tb.appendChild(li); });
    var sb = $('#steps'); sb.textContent = '';
    STEPS.forEach(function (x) { var li = el('li'); li.appendChild(el('b', null, lang === 'uk' ? x[0] : x[1])); li.appendChild(el('span', null, lang === 'uk' ? x[2] : x[3])); sb.appendChild(li); });
  }

  /* ——— мова ——— */
  function setLang(l) {
    lang = T[l] ? l : 'uk';
    document.documentElement.lang = lang;
    document.title = t(document.documentElement.getAttribute('data-title') || 'doc.title');
    document.querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = t(e.getAttribute('data-i18n')); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    syncReelLabel(); renderFilters(); renderGrid(); renderCases(); renderCaseCards(); renderPrices();
    try { localStorage.setItem('ksm-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });

  /* ——— ролик у шапці ——— */
  var reel = $('#reel'), toggle = $('#reelToggle');
  function syncReelLabel() { if (reel && toggle) toggle.textContent = t(reel.paused ? 'reel.play' : 'reel.pause'); }
  if (reel && toggle) {
    toggle.addEventListener('click', function () { if (reel.paused) { var p = reel.play(); if (p && p.catch) p.catch(function () {}); } else reel.pause(); });
    reel.addEventListener('play', syncReelLabel); reel.addEventListener('pause', syncReelLabel);
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) { var p = reel.play(); if (p && p.catch) p.catch(function () {}); }
  }

  /* ——— старт ——— */
  var saved = null; try { saved = localStorage.getItem('ksm-lang'); } catch (e) {}
  var q = /[?&]lang=(uk|en)/.exec(location.search);
  var auto = /^(uk|ru)/i.test(navigator.language || '') ? 'uk' : 'en';
  if ($('#year')) $('#year').textContent = new Date().getFullYear();
  setLang((q && q[1]) || saved || auto);
  if (reel) guard(reel);

  // посилання на роботу: /#w=<id> (на нього веде сторінка /w/<id>)
  var wm = /[#&?]w=([\w-]+)/.exec(location.hash + location.search);
  if (wm) {
    var wk = byId(wm[1]);
    if (wk) { var ws = $('#works'); if (ws) ws.scrollIntoView(); openPlayer(wk); }
  }
  // посилання на кейс: /#case-douvahy | /#case-mikronews | /#case-weather
  var cm = /^#(case-[\w-]+)$/.exec(location.hash);
  if (cm && !$('#caseList')) location.replace('/automation/' + location.search + location.hash); // старі посилання з головної
  else if (cm && $('#' + cm[1])) $('#' + cm[1]).scrollIntoView();
})();
