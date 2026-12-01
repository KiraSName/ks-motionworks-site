/* Google Analytics 4 + згода на аналітичні cookies (спільний скрипт для всіх сторінок).
 *
 * - Скрипт Google (gtag.js) НЕ завантажується, доки відвідувач не натисне «Прийняти».
 * - Вибір зберігається в localStorage ('ksm-consent'); змінити його можна через «Налаштування cookies» у футері.
 * - В аналітику не передаються персональні дані: адреса сторінки й реферер — без параметрів запиту та #-фрагмента,
 *   user_id не задається, Google Signals і рекламна персоналізація вимкнені.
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

  function stripUrl(u) { return String(u || '').split('#')[0].split('?')[0]; }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    w['ga-disable-' + GA_ID] = false;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    d.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, {
      page_location: stripUrl(location.href),
      page_referrer: stripUrl(d.referrer),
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
