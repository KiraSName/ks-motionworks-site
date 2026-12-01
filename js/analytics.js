/* Google Analytics 4 + згода на аналітичні cookies (спільний скрипт для всіх сторінок).
 *
 * - Скрипт Google (gtag.js) НЕ завантажується, доки відвідувач не натисне «Прийняти».
 * - Вибір зберігається в localStorage ('ksm-consent'); змінити його можна через «Налаштування cookies» у футері.
 * - В аналітику не передаються персональні дані: адреса сторінки — без параметрів запиту та #-фрагмента, КРІМ
 *   перевірених міток кампанії utm_source/medium/campaign/content/term/id (див. safeUtm); реферер — лише домен;
 *   user_id не задається, Google Signals і рекламна персоналізація вимкнені.
 * - Адреса сторінки з перевіреними UTM фіксується на старті скрипта, тому мітки не губляться, коли згоду
 *   дають пізніше (кнопка «Прийняти» натискається вже після завантаження сторінки).
 * Підключення: <script src="/js/analytics.js" defer></script> у <head> (один раз на сторінку).
 */
(function () {
  'use strict';
  var GA_ID = 'G-5PNSFBEBYM';
  var KEY = 'ksm-consent';
  var w = window, d = document, root = d.documentElement;

  if (w.__ksmAnalytics) return; // захист від подвійного підключення
  w.__ksmAnalytics = true;

  var TXT = {
    uk: {
      msg: 'Сайт використовує аналітичні cookies Google Analytics, щоб зрозуміти, які сторінки й роботи цікавлять відвідувачів. Вони вмикаються лише за вашою згодою, без реклами й персоналізації.',
      more: 'Докладніше',
      yes: 'Прийняти',
      no: 'Відхилити',
      settings: 'Налаштування cookies',
      label: 'Cookies'
    },
    en: {
      msg: 'This site uses Google Analytics cookies to understand which pages and works interest visitors. They are switched on only with your consent, with no advertising or personalisation.',
      more: 'Learn more',
      yes: 'Accept',
      no: 'Decline',
      settings: 'Cookie settings',
      label: 'Cookies'
    }
  };
  function lang() { return root.lang === 'en' ? 'en' : 'uk'; }

  /* ——— збережений вибір ——— */
  var memory = null; // якщо localStorage недоступний — пам'ятаємо вибір до перезавантаження
  function getChoice() {
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) { v = memory; }
    return v === 'granted' || v === 'denied' ? v : null;
  }
  function setChoice(v) {
    memory = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  /* ——— Google tag: Consent Mode v2, за замовчуванням усе заборонено ——— */
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  /* ——— UTM: лише дозволені ключі та перевірені значення ———
   * Значення проходить, якщо воно: ≤100 символів, складається з літер/цифр/пробілу та . _ ~ + -,
   * не схоже на телефон (7+ цифр підряд, пробіли й дефіси всередині ігноруються), не містить
   * довгих «токенових» послідовностей (24+ літер/цифр без роздільників) і не починається з eyJ (JWT).
   * Решта параметрів URL (email, token, fbclid, gclid, id, ...) не передається ніколи. */
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];
  function cleanUtm(raw) {
    var v = String(raw == null ? '' : raw).trim();
    if (!v || v.length > 100) return null;
    if (!/^[\p{L}\p{N} ._~+-]+$/u.test(v)) return null;
    if (/\d{7,}/.test(v.replace(/[ ._~+-]/g, ''))) return null;
    if (/[A-Za-z0-9]{24,}/.test(v) || /^eyJ/.test(v)) return null;
    return v;
  }
  function safeQuery(search) {
    var out = [];
    try {
      var qp = new URLSearchParams(search || '');
      UTM_KEYS.forEach(function (k) {
        if (!qp.has(k)) return;
        var v = cleanUtm(qp.get(k));
        if (v) out.push(k + '=' + encodeURIComponent(v));
      });
    } catch (e) {}
    return out.length ? '?' + out.join('&') : '';
  }
  function originOf(u) { var m = /^(https?:\/\/[^\/?#]+)/i.exec(String(u || '')); return m ? m[1] : ''; }
  function safeLocation() {
    var base = (location.origin && location.origin !== 'null') ? location.origin : location.protocol + '//' + location.host;
    return base + location.pathname + safeQuery(location.search);
  }
  // фіксуємо на старті: мітки доживуть до моменту згоди, навіть якщо адресу пізніше змінить history.replaceState
  var landing = { location: safeLocation(), referrer: originOf(d.referrer) };
  w.__ksmAnalyticsLanding = landing; // лише для перевірки/налагодження

  var loaded = false;
  function loadAnalytics() {
    w['ga-disable-' + GA_ID] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (loaded) return; // повторна згода на тій самій сторінці: скрипт уже на місці, достатньо зняти заборону
    loaded = true;
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    d.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, {
      page_location: landing.location,
      page_referrer: landing.referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }

  function expireCookie(name) {
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    domains.forEach(function (dom) {
      d.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (dom ? '; domain=' + dom : '');
    });
  }
  function revokeAnalytics() {
    w['ga-disable-' + GA_ID] = true;
    gtag('consent', 'update', { analytics_storage: 'denied' });
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n.indexOf('_gat') === 0) expireCookie(n);
    });
  }

  /* ——— банер ——— */
  var banner = null, btnYes, btnNo, msgEl, moreEl, settingsLink;

  function el(tag, cls, text) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function buildBanner() {
    banner = el('div', 'ksm-cookie');
    banner.setAttribute('role', 'region');
    banner.hidden = true;
    var p = el('p', 'ksm-cookie-text');
    msgEl = el('span');
    moreEl = el('a');
    moreEl.rel = 'noopener';
    p.appendChild(msgEl); p.appendChild(d.createTextNode(' ')); p.appendChild(moreEl);
    var row = el('div', 'ksm-cookie-actions');
    btnYes = el('button', 'btn btn-main'); btnYes.type = 'button';
    btnNo = el('button', 'btn btn-ghost'); btnNo.type = 'button';
    row.appendChild(btnNo); row.appendChild(btnYes);
    banner.appendChild(p); banner.appendChild(row);
    d.body.appendChild(banner);
    btnYes.addEventListener('click', function () { decide('granted'); });
    btnNo.addEventListener('click', function () { decide('denied'); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && banner && !banner.hidden && getChoice()) hideBanner(); });
  }

  function paint() {
    var t = TXT[lang()];
    if (banner) {
      banner.setAttribute('aria-label', t.label);
      msgEl.textContent = t.msg;
      moreEl.textContent = t.more;
      moreEl.href = '/privacy#' + (lang() === 'en' ? 'cookies-en' : 'cookies');
      btnYes.textContent = t.yes;
      btnNo.textContent = t.no;
    }
    if (settingsLink) settingsLink.textContent = t.settings;
  }

  function showBanner() {
    // модальне вікно плеєра (<dialog>) перекриває банер і блокує клік по ньому: чекаємо, поки його закриють
    var dlg = d.querySelector('dialog[open]');
    if (dlg) {
      var again = function () { dlg.removeEventListener('close', again); showBanner(); };
      dlg.addEventListener('close', again);
      return;
    }
    if (!banner) buildBanner();
    paint();
    banner.hidden = false;
  }
  function hideBanner() { if (banner) banner.hidden = true; }

  function decide(v) {
    setChoice(v);
    hideBanner();
    if (v === 'granted') loadAnalytics(); else revokeAnalytics();
    if (settingsLink) settingsLink.focus();
  }

  function addSettingsLink() {
    var host = d.querySelector('.foot-links');
    if (!host) return;
    settingsLink = el('a');
    settingsLink.href = '#cookie-settings';
    settingsLink.addEventListener('click', function (e) { e.preventDefault(); showBanner(); btnNo.focus(); });
    host.appendChild(settingsLink);
  }

  // згода змінена в іншій вкладці — застосовуємо й тут
  w.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    var c = getChoice();
    if (c === 'granted') { hideBanner(); loadAnalytics(); }
    else if (c === 'denied') { hideBanner(); revokeAnalytics(); }
  });

  function init() {
    addSettingsLink();
    paint();
    var c = getChoice();
    if (c === 'granted') loadAnalytics();
    else if (c === null) showBanner();
    // реагуємо на перемикання мови UA/EN (його виконують site.js / legal.js)
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
