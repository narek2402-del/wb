(() => {
'use strict';
const config = window.ZMEDIA_PAGE_CONFIG;
const mount = document.getElementById('zmedia-platform');
if (!mount || !config || mount.dataset.ready) return;
mount.dataset.ready = 'true';
const isPost = config.key === 'pochta';
const testPage = config.isTestPage === true || /-test\/?$/.test(location.pathname);
const numeric = v => v == null || v === '' ? null : (Number.isFinite(Number(v)) ? Number(v) : null);
const pinColor = /^#[a-f\d]{6}$/i.test(config.pinColor) ? config.pinColor : '#215b83';
const pinText = String(config.pinText).replace(/[^A-ZА-Я]/gi,'').slice(0,3);
const publicUrl = value => {try {const u = new URL(value); return u.protocol === 'https:' ? u.href : ''} catch {return ''}};
const readField = (object, key) => key.split('.').reduce((value, part) => value?.[part], object);
function groupPins(items) {
  const groups = new Map();
  for (const item of items) {
    const key = isPost ? item.id : item.loc.join(',');
    const group = groups.get(key) || [];
    group.push(item); groups.set(key,group);
  }
  return groups;
}
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const stylized = {
  ...config,
  heroLineOne:config.heroLineOne || "Реклама на экранах",
  heroLineTwo:config.heroLineTwo || "рядом с вашим бизнесом",
  statsHtml: '<span><strong>' + escapeText(config.stats[0]) + '</strong></span>' + config.stats.slice(1).map(t => '<span>' + escapeText(t) + '</span>').join(''),
  galleryHtml: config.gallery.map((p,i) => '<button type="button" class="lf-photo" data-lf-photo="' + (i+1) + '"><img src="' + escapeText(publicUrl(p.url)) + '" width="800" height="500" alt="' + escapeText(p.alt) + '" loading="lazy"></button>').join(''),
  faqHtml: config.faq.map(([q,a],i) => '<details class="lf-faq" name="platform-faq" id="faq-' + (i+1) + '"><summary>' + escapeText(q) + '<span class="wb-faq-icon" aria-hidden="true">+</span></summary><p>' + escapeText(a) + '</p></details>').join(''),
};
const markup = "<div id=\"lights-wb\" class=\"tilda-screens-wrapper\" data-wb-version=\"stitch\">\n<svg class=\"wb-symbols\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n  <symbol id=\"wb-icon-pin\" viewBox=\"0 0 24 24\"><path d=\"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.25\"/></symbol>\n  <symbol id=\"wb-icon-search\" viewBox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"5.5\"/><path d=\"m15 15 5 5\"/></symbol>\n  <symbol id=\"wb-icon-screen\" viewBox=\"0 0 24 24\"><rect x=\"7\" y=\"3\" width=\"10\" height=\"16\" rx=\"1.25\"/><path d=\"M5 22h14m-7-3v3\"/></symbol>\n  <symbol id=\"wb-icon-plan\" viewBox=\"0 0 24 24\"><path d=\"M7 3h7l4 4v14H7zM14 3v5h4M10 12h5m-5 4h5\"/></symbol>\n  <symbol id=\"wb-icon-calendar\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"6\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M8 3v5m8-5v5M4 10h16m-12 5h3m2 0h3\"/></symbol>\n  <symbol id=\"wb-icon-report\" viewBox=\"0 0 24 24\"><path d=\"M5 19V5m0 14h14M9 15v-3m4 3V9m4 6V6\"/></symbol>\n  <symbol id=\"wb-icon-check\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"m8 12 3 3 5-6\"/></symbol>\n</svg>\n<div class=\"lw-header-shell\">\n  <header class=\"lw-top lf-wrap\">\n    <div class=\"lw-brand-row\"><a href=\"https://zasvetis-media.ru/\" class=\"logo-container\"> <span class=\"logo-text\">z-media</span> <span class=\"wave-brand\">{{pinText}}</span>  </a><button id=\"lw-city-open\" type=\"button\" aria-label=\"Выбрать город\" aria-haspopup=\"dialog\"><svg class=\"wb-icon\" data-icon=\"pin\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg><span id=\"lw-city-name\">Город</span><svg class=\"wb-icon\" data-icon=\"chevron-down\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></div>\n    <nav class=\"lf-nav\" aria-label=\"Разделы страницы\"><details class=\"lf-platforms\" id=\"lw-platforms\"><summary class=\"lf-glass\"><i class=\"lf-i lf-i-map\" aria-hidden=\"true\"></i>Площадки<svg class=\"wb-icon\" data-icon=\"chevron-down\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><div class=\"lf-platform-list\"><a href=\"#lw-stage\">Wildberries</a><a href=\"https://zasvetis-media.ru/pochta\">Почта России</a><a href=\"https://zasvetis-media.ru/cityformat\">Ситиформат</a><a href=\"https://zasvetis-media.ru/\">Все площадки</a></div></details><a href=\"#lw-format\">Фото площадок</a><a href=\"#lw-steps\">Как запустить</a><a href=\"#lw-faq\">FAQ</a></nav>\n    <div class=\"lw-tools\"><button class=\"lw-basket\" type=\"button\" id=\"lw-open\" hidden><i class=\"lf-i lf-i-list\" aria-hidden=\"true\"></i>К расчёту <span id=\"lw-count\">0</span></button><a class=\"wb-header-quote\" href=\"#lw-request\" data-wb-lead>Получить расчёт <span class=\"wb-cta-arrow\"><svg class=\"wb-icon\" data-icon=\"up-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg></span></a></div>\n  </header>\n</div>\n<main>\n<section id=\"lw-stage\" class=\"lf-wrap wb-hero wb-panel\" aria-labelledby=\"lw-title\">\n  <div class=\"wb-hero-copy\">\n    <p class=\"wb-hero-kicker\"><svg class=\"wb-icon\" data-icon=\"monitor\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8m-4-4v4\"/></svg>{{brandText}}</p>\n    <h1 id=\"lw-title\"><span class=\"wb-tone\">{{heroLineOne}}</span><br>{{heroLineTwo}}</h1>\n    <p class=\"lw-offer\">Найдите экраны вокруг нужного адреса, сравните площадки и запросите расчёт по выбранным точкам.</p>\n    <form id=\"wb-hero-search\" class=\"wb-hero-search\" aria-label=\"Поиск экранов по адресу\">\n      <div class=\"lf-address\"><svg class=\"wb-icon\" data-icon=\"search\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/></svg><input id=\"wb-hero-address\" type=\"search\" aria-label=\"Город, улица и дом\" placeholder=\"Город, улица и дом\" required autocomplete=\"off\" maxlength=\"160\"><button class=\"wb-address-clear\" type=\"button\" data-wb-clear=\"wb-hero-address\" aria-label=\"Очистить адрес\" hidden>×</button></div>\n      <button class=\"lw-button wb-primary\" type=\"submit\">Найти площадки</button>\n    </form>\n    <div class=\"wb-hero-actions\"><button class=\"lf-glass wb-dark\" type=\"button\" data-wb-hero-action=\"lw-near-me\"><svg class=\"wb-icon\" data-icon=\"locate\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3\"/></svg>Рядом со мной</button><button class=\"lf-glass\" type=\"button\" data-wb-hero-action=\"lw-network\"><svg class=\"wb-icon\" data-icon=\"layers\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5\"/></svg>Вся сеть</button><details class=\"wb-search-options wb-hero-radius\"><summary>Радиус поиска <span id=\"wb-radius-summary\">1 км</span></summary>\n              <div class=\"wb-radius-controls\">\n                <label class=\"lf-radius\" for=\"wb-radius\"><span>Радиус</span><input id=\"wb-radius\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\" aria-label=\"Радиус поиска\" aria-valuetext=\"1 км\"><output id=\"wb-radius-value\" for=\"wb-radius\" aria-hidden=\"true\">1 км</output></label>\n                <div class=\"wb-radius-options\" role=\"group\" aria-label=\"Быстрый выбор радиуса\">\n                  <button type=\"button\" data-wb-radius=\"1\" aria-label=\"Радиус 1 километр\" aria-pressed=\"true\">1 км</button><button type=\"button\" data-wb-radius=\"2\" aria-pressed=\"false\">2 км</button>\n                  <button type=\"button\" data-wb-radius=\"3\" aria-label=\"Радиус 3 километра\" aria-pressed=\"false\">3 км</button>\n                  <button type=\"button\" data-wb-radius=\"5\" aria-label=\"Радиус 5 километров\" aria-pressed=\"false\">5 км</button>\n                </div>\n              </div>\n              </details></div>\n    <div class=\"wb-network-summary\">{{statsHtml}}</div>\n  </div>\n  <div class=\"wb-hero-visual\">\n    <figure class=\"wb-hero-plane\">\n      <img id=\"lw-showcase-image\" src=\"{{hero}}\" width=\"1792\" height=\"1008\" alt=\"{{brandText}}\" fetchpriority=\"high\">\n      <div class=\"wb-ad-plane\" aria-hidden=\"true\"><div class=\"wb-ad-slot\">\n        <video muted playsinline preload=\"none\" tabindex=\"-1\" aria-hidden=\"true\"></video>\n        <video muted playsinline preload=\"none\" tabindex=\"-1\" aria-hidden=\"true\"></video>\n      </div></div>\n    </figure>\n  </div>\n</section>\n<section class=\"lf-wrap wb-panel wb-map-section\" id=\"wb-map-section\" aria-labelledby=\"lw-map-heading\">\n  <div class=\"wb-section-head\"><div><h2 id=\"lw-map-heading\"><span class=\"wb-tone\">Карта экранов</span> в вашем районе</h2><p>Нажмите на метку, чтобы открыть карточку площадки и добавить её к расчёту.</p></div></div>\n  <div class=\"lw-map-block\" aria-labelledby=\"lw-map-heading\" role=\"region\">\n    <section class=\"lw-search\" id=\"lw-map-search\" aria-labelledby=\"lw-search-heading\">\n          <div class=\"lw-map-search-fields\">\n            <form id=\"lw-search\" class=\"lw-form\">\n              <label class=\"wb-address-label\" id=\"lw-search-heading\" for=\"lw-address\">Адрес размещения</label>\n              <div class=\"lf-address\">\n                <svg class=\"wb-icon\" data-icon=\"search\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/></svg>\n                <input id=\"lw-address\" type=\"search\" placeholder=\"Город, улица и дом\" autocomplete=\"off\" required maxlength=\"160\"><button class=\"wb-address-clear\" type=\"button\" data-wb-clear=\"lw-address\" aria-label=\"Очистить адрес\" hidden>×</button>\n              </div>\n              <button id=\"lw-find\" class=\"lw-button\" type=\"submit\"><span id=\"lw-find-text\">Найти площадки</span></button>\n              <details class=\"wb-search-options\"><summary>Радиус поиска <span id=\"lw-radius-summary\">1 км</span></summary>\n              <div class=\"wb-radius-controls\">\n                <label class=\"lf-radius\" for=\"lw-radius\"><span>Радиус</span><input id=\"lw-radius\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\" aria-label=\"Радиус поиска\" aria-valuetext=\"1 км\"><output id=\"lw-radius-value\" for=\"lw-radius\" aria-hidden=\"true\">1 км</output></label>\n                <div class=\"wb-radius-options\" role=\"group\" aria-label=\"Быстрый выбор радиуса\">\n                  <button type=\"button\" data-wb-radius=\"1\" aria-label=\"Радиус 1 километр\" aria-pressed=\"true\">1 км</button><button type=\"button\" data-wb-radius=\"2\" aria-pressed=\"false\">2 км</button>\n                  <button type=\"button\" data-wb-radius=\"3\" aria-label=\"Радиус 3 километра\" aria-pressed=\"false\">3 км</button>\n                  <button type=\"button\" data-wb-radius=\"5\" aria-label=\"Радиус 5 километров\" aria-pressed=\"false\">5 км</button>\n                </div>\n              </div>\n              </details>\n              \n              <div class=\"wb-search-secondary\">\n                <button id=\"lw-near-me\" type=\"button\"><svg class=\"wb-icon\" data-icon=\"locate\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3\"/></svg>Рядом со мной</button>\n                <button id=\"lw-network\" type=\"button\"><svg class=\"wb-icon\" data-icon=\"layers\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5\"/></svg>Вся сеть</button>\n              </div>\n            </form>\n            <p id=\"lw-status\" class=\"lw-status\" role=\"status\" hidden></p>\n            <button class=\"lf-glass\" id=\"wb-expand-radius\" type=\"button\" hidden>Расширить радиус</button>\n            <a href=\"#lw-results-section\" id=\"lw-results-jump\" class=\"wb-results-jump\" hidden>Адресная программа и OTS ↓</a>\n          </div>\n        </section>\n    <div class=\"lw-map-panel\" id=\"lw-map-panel\">\n        <div class=\"lw-map\" id=\"lw-map\" role=\"region\" aria-label=\"Интерактивная карта рекламных экранов\"></div>\n        <div class=\"lw-map-network\"><p class=\"lw-map-label\">{{place}}</p>\n        <div class=\"lw-map-controls\" aria-label=\"Масштаб карты\"><button class=\"lf-glass lf-icon-only\" id=\"lw-minus\" type=\"button\" aria-label=\"Уменьшить карту\"><i class=\"lf-i lf-i-minus\" aria-hidden=\"true\"></i></button><button class=\"lf-glass lf-icon-only\" id=\"lw-plus\" type=\"button\" aria-label=\"Увеличить карту\"><i class=\"lf-i lf-i-plus\" aria-hidden=\"true\"></i></button></div>\n        </div>\n      </div>\n    <aside id=\"lw-detail\" class=\"lw-detail\" data-state=\"intro\" aria-labelledby=\"lw-detail-title\">\n      <button id=\"lw-dismiss\" class=\"lw-dismiss\" type=\"button\" aria-label=\"Закрыть карточку\" hidden><i class=\"lf-i lf-i-close\" aria-hidden=\"true\"></i></button>\n      <div class=\"lw-detail-copy\"><p class=\"wb-detail-kicker\"><span aria-hidden=\"true\"></span>Выбранная точка</p><h2 id=\"lw-detail-title\" tabindex=\"-1\">{{place}}</h2><p class=\"lw-format\" id=\"lw-detail-meta\"></p><figure class=\"wb-screen-photo\"><button type=\"button\" class=\"wave-detail-image\" aria-label=\"Увеличить фото\"><img src=\"https://raw.githubusercontent.com/narek2402-del/wb/refs/heads/master/IMG_1359.JPG\" alt=\"{{brandText}}\" loading=\"lazy\"></button><figcaption>Фото размещения</figcaption></figure><div id=\"lw-side-list\" class=\"wave-sides\" hidden></div><p id=\"lw-detail-facts\" class=\"wb-detail-facts\"></p><button id=\"lw-detail-photo\" class=\"wb-detail-photos\" type=\"button\" aria-haspopup=\"dialog\">Смотреть фото формата</button><button id=\"lw-add\" class=\"lw-button\" type=\"button\" hidden>Добавить к расчёту</button><button id=\"lw-card-open\" class=\"lw-ghost\" type=\"button\" hidden>Посмотреть расчёт</button><button id=\"lw-single-quote\" class=\"lw-ghost\" type=\"button\" hidden>Рассчитать размещение</button></div></aside>\n  </div>\n  <div class=\"wb-map-results\"><dl id=\"wb-map-summary\" class=\"lf-stats\" hidden aria-label=\"Оценка контактов\"><div><dt>{{unitHeading}}</dt><dd id=\"lw-stat-count\">0</dd></div><div><dt>{{secondStat}}</dt><dd id=\"lw-stat-day\">0</dd></div><div><dt>{{thirdStat}}</dt><dd id=\"lw-stat-month\">0</dd></div></dl><div id=\"lw-results\" class=\"lw-results\" tabindex=\"-1\" aria-label=\"Результаты поиска и расчёт\" hidden>\n            <ol id=\"lw-list\" aria-label=\"Экраны по расстоянию\"></ol>\n            <div class=\"wb-result-quote-actions\">\n              <button id=\"lw-results-quote\" class=\"lw-button wb-primary wb-results-main\" type=\"button\" hidden>Рассчитать все найденные</button>\n              <button id=\"lw-results-quote-picked\" class=\"lw-button wb-secondary wb-results-main\" type=\"button\" hidden>Рассчитать выбранные</button>\n            </div>\n            <div class=\"lf-result-actions\">\n              <a class=\"lf-glass\" href=\"#lw-results-section\"><i class=\"lf-i lf-i-list\" aria-hidden=\"true\"></i>Все адреса</a>\n              <button type=\"button\" class=\"lf-glass\" data-lf-export=\"found\"><i class=\"lf-i lf-i-download\" aria-hidden=\"true\"></i>Скачать список (Excel)</button>\n              <button id=\"lw-more\" class=\"lw-ghost\" type=\"button\" hidden>Ещё точки</button>\n            </div>\n          </div></div>\n</section>\n<section id=\"lw-results-section\" class=\"lf-section lf-results-section\" aria-labelledby=\"lw-table-title\" hidden><div class=\"lf-wrap\">\n  <div class=\"lf-section-head\"><div><h2 id=\"lw-table-title\">Площадки в радиусе</h2><p id=\"lw-table-area\"></p></div><div class=\"lf-actions\"><button type=\"button\" class=\"lf-glass\" data-lf-export=\"found\"><i class=\"lf-i lf-i-download\" aria-hidden=\"true\"></i>Скачать Excel</button><button type=\"button\" class=\"lw-button\" data-lf-quote=\"found\"><i class=\"lf-i lf-i-arrow\" aria-hidden=\"true\"></i>Рассчитать все точки</button></div></div>\n  \n  <div class=\"lf-table\" role=\"region\" aria-label=\"Результаты поиска экранов\" tabindex=\"0\"><table><thead><tr><th scope=\"col\">GID / ID</th><th scope=\"col\">Адрес</th><th scope=\"col\">Тип</th><th scope=\"col\">Расстояние</th><th scope=\"col\">{{tableStat}}</th><th scope=\"col\">Действие</th></tr></thead><tbody id=\"lw-table-body\"></tbody></table></div>\n  <div id=\"lw-mobile-results\" class=\"wb-mobile-results\" aria-label=\"Результаты поиска экранов\"></div>\n  <div class=\"lf-table-foot\"><p id=\"lw-ots-note\">OTS — оценка количества контактов с рекламой.</p><button type=\"button\" id=\"lw-table-more\" class=\"lf-glass\" hidden><i class=\"lf-i lf-i-plus\" aria-hidden=\"true\"></i>Показать ещё</button></div>\n</div></section>\n<section id=\"lw-format\" class=\"lf-section\" aria-labelledby=\"lw-format-title\"><div class=\"lf-wrap\">\n  <div class=\"lf-section-head\"><div><h2 id=\"lw-format-title\"><span class=\"wb-tone\">Фото</span> живых размещений</h2><p>{{galleryText}}</p></div><div class=\"lf-actions lf-gallery-controls\" aria-label=\"Листать галерею\"><button type=\"button\" class=\"lf-glass lf-icon-only\" id=\"lw-photo-prev\" aria-label=\"Предыдущие фотографии\"><i class=\"lf-i lf-i-left\" aria-hidden=\"true\"></i></button><button type=\"button\" class=\"lf-glass lf-icon-only\" id=\"lw-photo-next\" aria-label=\"Следующие фотографии\"><i class=\"lf-i lf-i-right\" aria-hidden=\"true\"></i></button></div></div>\n  <div class=\"lf-gallery\" id=\"lw-gallery\">{{galleryHtml}}</div>\n  <button class=\"lf-glass\" id=\"lw-screen-photo\" type=\"button\" aria-haspopup=\"dialog\">Увеличить фото <span aria-hidden=\"true\">↗</span></button>\n  \n</div></section>\n<section id=\"lw-steps\" class=\"lf-section wb-process\" aria-labelledby=\"lw-steps-title\">\n  <div class=\"lf-wrap\">\n    <div class=\"wb-section-head\"><div><h2 id=\"lw-steps-title\"><span class=\"wb-tone\">Как запустить</span> рекламную кампанию</h2><p>От первого адреса до запуска кампании</p></div></div>\n    <div class=\"wb-step-grid\">\n      <div><ol class=\"wb-step-list\" aria-label=\"Этапы запуска\"><li><button type=\"button\" data-wb-step=\"0\" aria-pressed=\"true\" aria-controls=\"wb-scene-1\"><span class=\"wb-step-icon\">01</span><span><strong>Подберите экраны</strong><small>Укажите адрес офиса, магазина или нужный район и отметьте ближайшие площадки.</small></span></button></li>\n<li><button type=\"button\" data-wb-step=\"1\" aria-pressed=\"false\" aria-controls=\"wb-scene-2\"><span class=\"wb-step-icon\">02</span><span><strong>Получите медиаплан</strong><small>Подготовим адресную программу, прогноз контактов и расчёт бюджета по выбранным точкам.</small></span></button></li>\n<li><button type=\"button\" data-wb-step=\"2\" aria-pressed=\"false\" aria-controls=\"wb-scene-3\"><span class=\"wb-step-icon\">03</span><span><strong>Согласуйте запуск</strong><small>Проверим ролик по требованиям выбранной площадки, согласуем даты показа и подготовим отчёт по кампании.</small></span></button></li></ol>\n      <button class=\"wb-process-play\" type=\"button\" data-wb-step-play aria-pressed=\"false\">Показать шаги по очереди</button></div>\n      <div class=\"wb-plan-panel\">\n        <div class=\"wb-plan-head\">\n          <span class=\"wb-plan-icon\"><svg class=\"wb-icon\" data-icon=\"sheet\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8m-8 4h8m-4-4v8\"/></svg></span>\n          <div><strong>Превью медиаплана</strong><p><span id=\"wb-plan-city\"></span><span id=\"wb-scene-1\">Подбор площадок</span><span id=\"wb-scene-2\" hidden>Расчёт размещения</span><span id=\"wb-scene-3\" hidden>Согласование запуска</span></p></div>\n          <span class=\"wb-plan-chip\">Предпросмотр</span>\n        </div>\n        <dl class=\"wb-plan-metrics\"><div><dt>Выбрано площадок</dt><dd id=\"wb-plan-count\">0</dd></div><div><dt>Прогноз контактов</dt><dd>—</dd></div></dl>\n        <dl class=\"wb-plan-facts\"><div><dt>Формат ролика</dt><dd>По ТЗ площадки</dd></div><div><dt>Частота показа</dt><dd>В медиаплане</dd></div><div><dt>Цена за показ</dt><dd>По запросу</dd></div><div><dt>Бюджет</dt><dd>По расчёту</dd></div></dl>\n        <a class=\"lw-button wb-plan-cta\" href=\"#lw-request\" data-wb-lead>Запросить точный расчёт <svg class=\"wb-icon\" data-icon=\"right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14m-7-7 7 7-7 7\"/></svg></a>\n      </div>\n    </div>\n  </div>\n</section>\n<section class=\"lf-wrap wb-split\" aria-labelledby=\"wb-split-title\">\n  <div class=\"wb-split-copy\">\n    <div><h2 id=\"wb-split-title\">Подберём экраны вокруг вашей точки</h2><p>Подготовим адресную программу и расчёт размещения.</p></div>\n    <a class=\"lf-glass\" href=\"#lw-request\" data-wb-lead>Получить медиаплан <svg class=\"wb-icon\" data-icon=\"chevron\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\"/></svg></a>\n  </div>\n  <div class=\"wb-split-visual\" aria-hidden=\"true\">\n    <div class=\"wb-screen-mock\"><div class=\"wb-screen-device\">z-media <span>wb</span></div><div class=\"wb-screen-display\"><span>9:16</span><div class=\"wb-screen-glyph\"><svg class=\"wb-icon\" data-icon=\"sparkles\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 2 7 7 2 9l5 2 2 5 2-5 5-2-5-2-2-5Zm9 9-1 3-3 1 3 1 1 3 1-3 3-1-3-1-1-3ZM4 16v6m-3-3h6\"/></svg></div><strong>Ваш бренд<br>рядом с домом</strong><small>{{brandText}}</small></div></div>\n  </div>\n</section>\n<section id=\"lw-faq\" class=\"lf-section\" aria-labelledby=\"lw-faq-title\"><div class=\"lf-wrap lf-columns\"><div><h2 id=\"lw-faq-title\"><span class=\"wb-tone\">Частые</span> вопросы</h2><p>О сроках запуска, требованиях к ролику и отчётности.</p><div class=\"wb-faq-contact\"><strong>Остались вопросы?</strong><nav class=\"lw-chats wb-global-chats\" aria-label=\"Чаты\"><a href=\"https://t.me/zasvetis_media\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"wb-icon\" data-icon=\"send\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13\"/></svg>Telegram</a><a href=\"https://max.ru/u/f9LHodD0cOJ3HsSJgCvjVuFx12YAmB5Fb2KI9j4BmwsqIJo1Ln_qCCFwLYY?text=%D0%94%D0%BE%D0%B1%D1%80%D1%8B%D0%B9%20%D0%B4%D0%B5%D0%BD%D1%8C%2C%20%D1%85%D0%BE%D1%82%D0%B5%D0%BB%D0%BE%D1%81%D1%8C%20%D0%B1%D1%8B%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE%D1%81%D1%82%D0%B8\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"wb-icon\" data-icon=\"message\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-3 3V9a6 6 0 0 1 6-6h5.5A7.5 7.5 0 0 1 21 11.5Z\"/><path d=\"M8 10h7m-7 4h4\"/></svg>MAX</a></nav></div></div><div>{{faqHtml}}</div></div></section>\n<section id=\"lw-request\" class=\"lf-section lf-request\" aria-labelledby=\"lw-request-title\"><div class=\"lf-wrap lf-request-grid\">\n  <div class=\"wb-lead-copy\">\n    <h2 id=\"lw-request-title\" tabindex=\"-1\"><span class=\"wb-tone\">Получите расчёт</span> размещения</h2>\n    <p>Подготовим медиаплан для выбранных экранов. Если у вас пока есть только адрес, подберём площадки вокруг него.</p>\n    <ul class=\"wb-lead-deliverables\"><li><span class=\"wb-lead-check\"><svg class=\"wb-icon\" data-icon=\"check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg></span>Список подходящих площадок</li><li><span class=\"wb-lead-check\"><svg class=\"wb-icon\" data-icon=\"check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg></span>Стоимость размещения</li><li><span class=\"wb-lead-check\"><svg class=\"wb-icon\" data-icon=\"check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg></span>Доступность площадок на нужные даты</li></ul>\n    \n    <nav class=\"lw-chats wb-global-chats\" aria-label=\"Чаты\"><a href=\"https://t.me/zasvetis_media\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"wb-icon\" data-icon=\"send\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13\"/></svg>Telegram</a><a href=\"https://max.ru/u/f9LHodD0cOJ3HsSJgCvjVuFx12YAmB5Fb2KI9j4BmwsqIJo1Ln_qCCFwLYY?text=%D0%94%D0%BE%D0%B1%D1%80%D1%8B%D0%B9%20%D0%B4%D0%B5%D0%BD%D1%8C%2C%20%D1%85%D0%BE%D1%82%D0%B5%D0%BB%D0%BE%D1%81%D1%8C%20%D0%B1%D1%8B%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE%D1%81%D1%82%D0%B8\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"wb-icon\" data-icon=\"message\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-3 3V9a6 6 0 0 1 6-6h5.5A7.5 7.5 0 0 1 21 11.5Z\"/><path d=\"M8 10h7m-7 4h4\"/></svg>MAX</a></nav>\n    <div class=\"lf-actions\"><button id=\"lw-return-map\" class=\"lf-glass\" type=\"button\" data-wb-map>Вернуться к карте</button><button id=\"lw-callback-open\" class=\"lf-glass\" type=\"button\" aria-haspopup=\"dialog\">Обратный звонок</button></div>\n  </div>\n  <form id=\"inline-submit-form\" novalidate class=\"lf-lead\" method=\"dialog\">\n<label class=\"lf-full wb-lead-field\"><span>Имя <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-lead-name\" name=\"name\" type=\"text\" placeholder=\"Как к вам обращаться\" autocomplete=\"name\" maxlength=\"100\" required aria-describedby=\"wb-lead-name-error\"><span id=\"wb-lead-name-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Телефон <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-lead-phone\" name=\"phone\" type=\"tel\" placeholder=\"+7 (999) 000-00-00\" autocomplete=\"tel\" maxlength=\"30\" required aria-describedby=\"wb-lead-phone-error\"><span id=\"wb-lead-phone-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Почта (Email) <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-lead-email\" name=\"email\" type=\"email\" placeholder=\"name@company.ru\" autocomplete=\"email\" maxlength=\"160\" required aria-describedby=\"wb-lead-email-error\"><span id=\"wb-lead-email-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Название бизнеса <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-lead-company\" name=\"company\" type=\"text\" placeholder=\"Например, стоматология «Улыбка» или ООО «Вектор»\" autocomplete=\"organization\" maxlength=\"150\" required aria-describedby=\"wb-lead-company-error\"><span id=\"wb-lead-company-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\" id=\"lw-area-label\"><span>Адрес или район размещения <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-lead-area\" name=\"area\" type=\"text\" placeholder=\"Например, Рязань, ул. Ленина, 10\" autocomplete=\"off\" maxlength=\"200\" required aria-describedby=\"wb-lead-area-error\"><span id=\"wb-lead-area-error\" class=\"wb-field-error\" hidden></span></label>\n<div class=\"wb-lead-selection\" id=\"lw-form-picks\" hidden><strong id=\"lw-form-selection\" data-selection-title></strong><p class=\"wb-lead-file\" data-selection-file></p><ul id=\"lw-form-pick-list\" data-selection-list></ul><div class=\"wb-lead-selection-actions\"><button type=\"button\" data-selection-more aria-controls=\"lw-form-pick-list\" aria-expanded=\"false\" hidden></button><a href=\"#wb-map-section\" data-wb-map>Изменить на карте</a><button type=\"button\" data-selection-clear>Очистить подборку</button></div></div>\n<label class=\"lf-consent lf-full\"><input id=\"wb-lead-consent\" name=\"personalDataConsent\" type=\"checkbox\" value=\"2026-12-02\" required aria-describedby=\"wb-lead-consent-error\"><span>Даю <a href=\"https://zasvetis-media.ru/consent\">согласие на обработку персональных данных</a> и ознакомился с <a href=\"https://zasvetis-media.ru/privacy\">политикой конфиденциальности</a> <span class=\"wb-required\" aria-hidden=\"true\">*</span></span></label><span id=\"wb-lead-consent-error\" class=\"wb-field-error\" hidden></span>\n    <div class=\"lf-trap hp-bot-trap\" aria-hidden=\"true\"><label>Оставьте поле пустым<input name=\"honeypot\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n    \n    <button class=\"lw-button lf-full\" type=\"submit\" disabled>Отправить заявку <span class=\"wb-cta-arrow\"><svg class=\"wb-icon\" data-icon=\"up-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg></span></button>\n    <p id=\"lw-lead-status\" role=\"status\" class=\"lf-full\" hidden></p>\n  </form>\n</div></section>\n<section class=\"lf-wrap wb-panel wb-platforms\" aria-labelledby=\"wb-platforms-title\"><div class=\"wb-section-head\"><div><h2 id=\"wb-platforms-title\"><span class=\"wb-tone\">Другие</span> рекламные площадки</h2><p>Выберите подходящий формат наружной и indoor-рекламы.</p></div></div><div class=\"wb-platform-grid\"><div class=\"wb-platform-card\" data-platform=\"billboard\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"8\" y=\"12\" width=\"48\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"13\" y=\"17\" width=\"38\" height=\"16\" rx=\"2\" fill=\"#C2F28C\"></rect>\n                  <path d=\"M32 38V54M22 54H42\" stroke=\"#111214\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path>\n                </svg></span><strong>Билборд</strong></div>\n<div class=\"wb-platform-card\" data-platform=\"supersite\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"6\" y=\"8\" width=\"52\" height=\"22\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"11\" y=\"13\" width=\"42\" height=\"12\" rx=\"2\" fill=\"#C2F28C\"></rect>\n                  <path d=\"M32 30V56M26 56H38M29 36H35M29 44H35\" stroke=\"#111214\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path>\n                </svg></span><strong>Суперсайт</strong></div>\n<a href=\"https://zasvetis-media.ru/cityformat\" class=\"wb-platform-card\" data-platform=\"cityformat\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"20\" y=\"8\" width=\"24\" height=\"42\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"24\" y=\"13\" width=\"16\" height=\"28\" rx=\"2\" fill=\"#C2F28C\"></rect>\n                  <path d=\"M16 54H48M27 50V54M37 50V54\" stroke=\"#111214\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path>\n                </svg></span><span class=\"wb-platform-arrow\"><svg class=\"wb-icon\" data-icon=\"up-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg></span><strong>Ситиформат</strong></a>\n<a href=\"https://zasvetis-media.ru/pochta\" class=\"wb-platform-card\" data-platform=\"russian-post\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"10\" y=\"16\" width=\"44\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <path d=\"M12 19L32 34L52 19\" stroke=\"#111214\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n                  <rect x=\"38\" y=\"34\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#C2F28C\" stroke=\"#111214\" stroke-width=\"2\"></rect>\n                </svg></span><span class=\"wb-platform-arrow\"><svg class=\"wb-icon\" data-icon=\"up-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg></span><strong>Почта России</strong></a>\n<a href=\"https://zasvetis-media.ru/jk\" class=\"wb-platform-card\" data-platform=\"residential\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"12\" y=\"10\" width=\"24\" height=\"44\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"36\" y=\"22\" width=\"16\" height=\"32\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"18\" y=\"18\" width=\"12\" height=\"16\" rx=\"2\" fill=\"#C2F28C\"></rect>\n                  <path d=\"M18 40H30M41 30H47M41 38H47M8 54H56\" stroke=\"#111214\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path>\n                </svg></span><span class=\"wb-platform-arrow\"><svg class=\"wb-icon\" data-icon=\"up-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17 17 7M7 7h10v10\"/></svg></span><strong>ЖК</strong></a>\n<div class=\"wb-platform-card\" data-platform=\"transport\"><span class=\"wb-platform-illustration\" aria-hidden=\"true\"><svg viewBox=\"0 0 64 64\" class=\"w-11 h-11\" fill=\"none\">\n                  <rect x=\"10\" y=\"14\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></rect>\n                  <rect x=\"15\" y=\"19\" width=\"22\" height=\"12\" rx=\"2\" fill=\"#C2F28C\"></rect>\n                  <rect x=\"41\" y=\"19\" width=\"8\" height=\"12\" rx=\"1.5\" stroke=\"#111214\" stroke-width=\"2\"></rect>\n                  <circle cx=\"20\" cy=\"46\" r=\"4.5\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></circle>\n                  <circle cx=\"44\" cy=\"46\" r=\"4.5\" fill=\"#FFFFFF\" stroke=\"#111214\" stroke-width=\"2.5\"></circle>\n                </svg></span><strong>Транспорт</strong></div></div></section>\n</main>\n<footer class=\"lf-footer\"><div class=\"lf-wrap wb-footer-inner\"><div><a href=\"https://zasvetis-media.ru/\" class=\"logo-container\"> <span class=\"logo-text\">z-media</span> <span class=\"wave-brand\">{{pinText}}</span>  </a><p><strong>z-media · Засветись Медиа</strong></p><p>{{brandText}}</p></div><div><strong>Реквизиты</strong><p>ИП Казарян Нарек Акопович · ИНН 621200665028 · ОГРНИП 317623400015286</p><p>Адрес: 391480, Рязанская обл., Путятинский р-н, с. Путятино, ул. Калинина, д. 18</p></div><div><strong>Контакты</strong><a href=\"tel:+74912510301\">8 (4912) 51-03-01</a><a href=\"mailto:Ryazan@zasvetis-media.ru\">Ryazan@zasvetis-media.ru</a><a href=\"https://t.me/zasvetis_media\"><svg class=\"wb-icon\" data-icon=\"send\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13\"/></svg>Telegram</a><a href=\"https://max.ru/u/f9LHodD0cOJ3HsSJgCvjVuFx12YAmB5Fb2KI9j4BmwsqIJo1Ln_qCCFwLYY?text=%D0%94%D0%BE%D0%B1%D1%80%D1%8B%D0%B9%20%D0%B4%D0%B5%D0%BD%D1%8C%2C%20%D1%85%D0%BE%D1%82%D0%B5%D0%BB%D0%BE%D1%81%D1%8C%20%D0%B1%D1%8B%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D0%BE%D0%B4%D1%80%D0%BE%D0%B1%D0%BD%D0%BE%D1%81%D1%82%D0%B8\"><svg class=\"wb-icon\" data-icon=\"message\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-3 3V9a6 6 0 0 1 6-6h5.5A7.5 7.5 0 0 1 21 11.5Z\"/><path d=\"M8 10h7m-7 4h4\"/></svg>MAX</a></div><div class=\"wb-footer-legal\"><p class=\"lf-legal\">Информация, размещённая на сайте, носит справочный характер и не является публичной офертой, определяемой положениями ст. 437 ГК РФ. Итоговая стоимость, адресная программа и условия размещения фиксируются в договоре и медиаплане.</p><div><a href=\"https://zasvetis-media.ru/privacy\">Политика конфиденциальности и cookie</a><a href=\"https://zasvetis-media.ru/consent\">Согласие на обработку данных</a><button class=\"zmedia-cookie-settings\" type=\"button\" data-zmedia-cookie-settings>Настройки cookie</button></div></div></div></footer>\n<aside class=\"wb-cookie-banner\" data-zmedia-cookie-banner aria-label=\"Настройки cookie\" hidden>\n  <p>Сайт использует cookie. Яндекс.Метрика запускается автоматически при открытии страницы. Здесь можно выбрать, сохранять ли в браузере источник перехода для форм Wildberries. <a href=\"https://zasvetis-media.ru/privacy#cookies\" target=\"_blank\" rel=\"noopener\">Политика использования cookie</a>.</p>\n  <div class=\"wb-cookie-actions\"><button type=\"button\" data-zmedia-cookie-choice=\"0\">Не сохранять источник</button><button type=\"button\" data-zmedia-cookie-choice=\"1\">Разрешить сохранение</button></div>\n</aside>\n<dialog class=\"lw-dialog\" id=\"lw-callback-dialog\" aria-labelledby=\"lw-callback-title\">\n  <form method=\"dialog\" class=\"lw-city-head\"><h2 id=\"lw-callback-title\">Позвоните мне</h2><button class=\"lf-glass lf-icon-only\" aria-label=\"Закрыть окно заявки\"><i class=\"lf-i lf-i-close\" aria-hidden=\"true\"></i></button></form>\n  <form id=\"kp-submit-form\" novalidate method=\"dialog\">\n    <label class=\"lf-full wb-lead-field\"><span>Имя <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-callback-name\" name=\"name\" type=\"text\" placeholder=\"Как к вам обращаться\" autocomplete=\"name\" maxlength=\"100\" required aria-describedby=\"wb-callback-name-error\"><span id=\"wb-callback-name-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Телефон <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"lw-callback-phone\" name=\"phone\" type=\"tel\" placeholder=\"+7 (999) 000-00-00\" autocomplete=\"tel\" maxlength=\"30\" required aria-describedby=\"lw-callback-phone-error\"><span id=\"lw-callback-phone-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Почта (Email) <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-callback-email\" name=\"email\" type=\"email\" placeholder=\"name@company.ru\" autocomplete=\"email\" maxlength=\"160\" required aria-describedby=\"wb-callback-email-error\"><span id=\"wb-callback-email-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Название бизнеса <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-callback-company\" name=\"company\" type=\"text\" placeholder=\"Например, стоматология «Улыбка» или ООО «Вектор»\" autocomplete=\"organization\" maxlength=\"150\" required aria-describedby=\"wb-callback-company-error\"><span id=\"wb-callback-company-error\" class=\"wb-field-error\" hidden></span></label>\n<label class=\"lf-full wb-lead-field\"><span>Адрес или район размещения <span class=\"wb-required\" aria-hidden=\"true\">*</span></span><input id=\"wb-callback-area\" name=\"area\" type=\"text\" placeholder=\"Например, Рязань, ул. Ленина, 10\" autocomplete=\"off\" maxlength=\"200\" required aria-describedby=\"wb-callback-area-error\"><span id=\"wb-callback-area-error\" class=\"wb-field-error\" hidden></span></label>\n<div class=\"wb-lead-selection\" hidden><strong data-selection-title></strong><p class=\"wb-lead-file\" data-selection-file></p><ul id=\"wb-callback-pick-list\" data-selection-list></ul><div class=\"wb-lead-selection-actions\"><button type=\"button\" data-selection-more aria-controls=\"wb-callback-pick-list\" aria-expanded=\"false\" hidden></button><a href=\"#wb-map-section\" data-wb-map>Изменить на карте</a><button type=\"button\" data-selection-clear>Очистить подборку</button></div></div>\n<label class=\"lf-consent lf-full\"><input id=\"lw-callback-consent\" name=\"personalDataConsent\" type=\"checkbox\" value=\"2026-12-02\" required aria-describedby=\"lw-callback-consent-error\"><span>Даю <a href=\"https://zasvetis-media.ru/consent\">согласие на обработку персональных данных</a> и ознакомился с <a href=\"https://zasvetis-media.ru/privacy\">политикой конфиденциальности</a> <span class=\"wb-required\" aria-hidden=\"true\">*</span></span></label><span id=\"lw-callback-consent-error\" class=\"wb-field-error\" hidden></span>\n<div class=\"lf-trap hp-bot-trap\" aria-hidden=\"true\"><label>Оставьте поле пустым<input name=\"honeypot\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n    <button id=\"lw-callback-send\" type=\"submit\" class=\"lw-button\" disabled>Отправить заявку</button>\n    <a href=\"tel:+74912510301\">Позвонить сейчас: 8 (4912) 51-03-01</a>\n    <p id=\"lw-callback-status\" role=\"status\" hidden></p>\n  </form>\n</dialog>\n<dialog class=\"lw-dialog\" id=\"lw-city-dialog\" aria-labelledby=\"lw-city-title\">\n  <form method=\"dialog\" class=\"lw-city-head\"><h2 id=\"lw-city-title\">Выберите город</h2><button class=\"lf-glass lf-icon-only\" aria-label=\"Закрыть выбор города\"><i class=\"lf-i lf-i-close\" aria-hidden=\"true\"></i></button></form>\n  <input id=\"lw-city-query\" type=\"search\" aria-label=\"Найти город\" placeholder=\"Найти город\" autocomplete=\"off\">\n  <button id=\"lw-city-near\" type=\"button\"><i class=\"lf-i lf-i-target\" aria-hidden=\"true\"></i>По моему местоположению</button>\n  <p id=\"lw-city-caption\" role=\"status\">Загружаем города…</p>\n  <div id=\"lw-city-list\"></div>\n</dialog>\n<dialog id=\"lw-dialog\" class=\"lw-dialog\" aria-labelledby=\"lw-quote-title\"><h2 id=\"lw-quote-title\">Подборка площадок</h2><p id=\"lw-area\"></p><ol id=\"lw-quote-list\"></ol><div class=\"lf-actions\"><button type=\"button\" class=\"lf-glass\" data-lf-export=\"selected\"><i class=\"lf-i lf-i-download\" aria-hidden=\"true\"></i>Скачать Excel</button><a class=\"lw-button\" href=\"#lw-request\" id=\"lw-quote-request\">Получить медиаплан</a><form method=\"dialog\"><button class=\"lf-glass\">К карте</button></form></div></dialog><dialog id=\"lw-photo-dialog\" class=\"lw-dialog lf-photo-dialog\" aria-label=\"Галерея рекламных экранов\"><form method=\"dialog\"><div class=\"lf-photo-dialog-nav\"><button type=\"button\" id=\"lw-photo-view-prev\" class=\"lf-glass lf-icon-only\" aria-label=\"Предыдущий кадр\"><i class=\"lf-i lf-i-left\" aria-hidden=\"true\"></i></button><output id=\"lw-photo-view-counter\" class=\"lf-photo-counter\" aria-live=\"polite\"></output><button type=\"button\" id=\"lw-photo-view-next\" class=\"lf-glass lf-icon-only\" aria-label=\"Следующий кадр\"><i class=\"lf-i lf-i-right\" aria-hidden=\"true\"></i></button></div><button class=\"lf-glass lf-icon-only\" aria-label=\"Закрыть фотографию\" autofocus><i class=\"lf-i lf-i-close\" aria-hidden=\"true\"></i></button></form><img id=\"lw-photo-view\" alt=\"\"><p id=\"lw-photo-description\" class=\"lf-photo-description\"></p></dialog></div>\n";
mount.innerHTML = markup.replace(/{{(\w+)}}/g, (_, key) => key.endsWith('Html') ? stylized[key] : escapeText(stylized[key]));
mount.querySelector('.tilda-screens-wrapper').style.setProperty('--zmedia-pin',pinColor);
if (testPage) {
  const notice = document.createElement('p'); notice.className = 'lf-lead-field';
  notice.textContent = 'Тестовая форма. Заявки проверяются без отправки.';
  mount.querySelector('#inline-submit-form').prepend(notice);
}

(() => {
  'use strict';
  const root = document.getElementById('lights-wb');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = 'true';
  const el = suffix => root.querySelector('#lw-' + suffix);
  const mapNode = el('map');
  const overviewCenter = [60, 72];
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const getDuration = () => reducedMotion() ? 0 : 350;
  const plural = new Intl.PluralRules('ru');
  const number = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
  const picked = new Map();
  let leadSelectionMode = 'radius';
  let found = [], active = null, search = null, shown = 3, ticket = 0;
  let mapAdapter = null, network = [], userMovedMap = false, citySelection = null;

  function loadScript(url, ms = 9000) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const time = setTimeout(() => reject(new Error('Библиотека не ответила')), ms);
      script.async = true;
      script.src = url;
      script.onload = () => { clearTimeout(time); resolve(); };
      script.onerror = () => { clearTimeout(time); reject(new Error('Библиотека недоступна')); };
      document.head.append(script);
    });
  }
  function limit(promise, duration) {
    return new Promise((resolve, reject) => {
      const time = setTimeout(() => reject(new Error('Сервис не ответил')), duration);
      Promise.resolve(promise).then(value => { clearTimeout(time); resolve(value); }, err => { clearTimeout(time); reject(err); });
    });
  }
  window.screensById = Object.create(null);
  window.filteredScreensList = [];
  function normalize(items) {
    if (!Array.isArray(items)) throw new Error('Каталог не загрузился');
    const seen = new Map();
    for (const item of items) {
      const lat = Number.parseFloat(item.lat), lon = Number.parseFloat(item.lon ?? item.lng);
      const gid = String(isPost ? item.name ?? item.id : item.gid ?? item.id ?? '').trim();
      const side = String(item.side ?? '').trim();
      const id = side ? gid + ':' + side : gid;
      const name = String(item.address ?? '').trim();
      if (!gid || !name || !Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
      const ods = numeric(item.ots);
      const loc = [lat,lon];
      const kind = item.format || item.type || config.place;
      const p = {...item,gid,side,address:name,kind,platform:config.platform,photoUrl:item.photoUrl || item.photo || ''};
      const point = {id,gid,side,name,loc,ots:ods,city:String(item.city || ''),region:String(item.region || ''),kind,
        screens:numeric(item.screens),traffic:numeric(item.traffic),photoUrl:p.photoUrl,details:p};
      window.screensById[id] = {type:'Feature',id,geometry:{type:'Point',coordinates:loc},properties:p};
      seen.set(id,point);
    }
    if (!seen.size) throw Error('Каталог площадок пуст');
    return [...seen.values()];
  }
  const map2Ready = (window.ymaps ? Promise.resolve() : loadScript("https://api-maps.yandex.ru/2.1/?apikey=d3dde2ab-832d-4c08-8e37-f4a401387ce2&suggest_apikey=9d849815-fab0-4ebf-9ff3-e7ea8f3ba527&lang=ru_RU"))
    .then(() => limit(new Promise((resolve, reject) => {
      if (window.ymaps?.ready) window.ymaps.ready(() => resolve(window.ymaps));
      else reject(new Error('Карта не загрузилась'));
    }), 6500)).catch(() => null);
  const leadConfig = {tracking:config.tracking, metricId:111310116, goal:config.metricGoal};
  window.formLoadedAt = Date.now();
  const inventoryReady = loadScript(config.catalogUrl,15000).then(() => normalize(window[config.catalogGlobal])).catch(() => null);

  ['pointerdown','wheel','keydown'].forEach(event => {
    mapNode.addEventListener(event, () => { userMovedMap = true; }, {capture:true, passive:true});
  });
  function meters(a,b) {
    return window.ymaps.coordSystem.geo.getDistance(a,b);
  }
  function near(db, loc, radiusKm) {
    return db.map(item => ({ ...item, distance: meters(loc, item.loc) })).filter(item => item.distance <= radiusKm * 1000).sort((a, b) => a.distance - b.distance || a.name.localeCompare(b.name, 'ru'));
  }
  function distanceLabel(m) {
    if (!Number.isFinite(m)) return '';
    return m < 1000 ? Math.round(m / 10) * 10 + ' м' : number.format(m / 1000) + ' км';
  }
  function countLabel(n) { return number.format(n) + ' ' + config.units[plural.select(n)]; }
  const radiusLabel = km => km < 1 ? number.format(km * 1000) + ' м' : number.format(km) + ' км';
  function coverage() {
    const count = citySelection?.items.length || network.length;
    root.querySelector('.lw-map-label').textContent = search ? 'Найдено · ' + countLabel(found.length)
      : citySelection ? citySelection.name + ' · ' + countLabel(count) : countLabel(count);
  }
  function status(message) { el('status').textContent = message; el('status').hidden = !message; }
  function drawSearchArea(adapter, search, km, fit) {
    adapter.range(search.loc,km,fit);
    mapNode.dataset.searchRadius = String(km);
    mapNode.dataset.searchCenter = search.loc.join(',');
  }

  function makeMap(api, db) {
    mapNode.classList.add('lw-map-v2');
    mapNode.dataset.provider = 'Yandex v2.1';
    const map = new api.Map(mapNode, {center:overviewCenter,zoom:3,controls:[]}, {suppressMapOpenBlock:true});
    const objectManager = new api.ObjectManager({clusterize:true,gridSize:64,geoObjectOpenBalloonOnClick:false});
    const pinImage = (stroke,width) => 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${pinColor}" stroke="${stroke}" stroke-width="${width}"/><text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-weight="800" font-size="11">${pinText}</text></svg>`);
    const icon = pinImage('#ffffff',2.5);
    const markedIcon = pinImage('#c2f28c',3.5);
    const cluster = api.templateLayoutFactory.createClass('<span class="wb-yandex-cluster" aria-hidden="true">{{properties.geoObjects.length}}</span>');
    const addressBadge = api.templateLayoutFactory.createClass('<span class="wb-customer-pin">Ваш адрес</span>');
    objectManager.objects.options.set({iconLayout:'default#image',iconImageHref:icon,iconImageSize:[28,28],iconImageOffset:[-14,-14]});
    objectManager.clusters.options.set({clusterIconLayout:cluster,clusterIconShape:{type:'Circle',coordinates:[0,0],radius:20}});
    // Co-located sides share one pin and remain distinct in the selection and Excel.
    const pinGroups = groupPins(db);
    const pinBySurface = new Map([...pinGroups.values()].flatMap(group => group.map(item => [item.id,group[0].id])));
    const pinFeatures = [...pinGroups.values()].map(group => window.screensById[group[0].id]);
    objectManager.objects.events.add('click', event => {
      const id = String(event.get('objectId'));
      const item = visibleItemsById.get(id);
      if (item) select(item,true);
    });
    map.geoObjects.add(objectManager);
    if (db.length) objectManager.add({type:'FeatureCollection',features:pinFeatures});
    map.behaviors.enable('scrollZoom');
    mapNode.dataset.zoom = map.getZoom();
    map.events.add('boundschange', () => { mapNode.dataset.zoom = map.getZoom(); });
    if (window.ResizeObserver) new ResizeObserver(() => map.container.fitToViewport()).observe(mapNode);
    let radiusFeature = null, addressMarker = null, displayed = null, marked = new Set();
    let visibleItemsById = new Map();
    const fitBounds = bounds => {
      if (bounds) map.setBounds(bounds,{checkZoomRange:true,zoomMargin:[88,32,47,32],duration:getDuration()}).catch(() => {});
    };
    return {
      visible(items) {
        if (displayed === items) return;
        displayed = items;
        visibleItemsById = new Map(items.map(item => [pinBySurface.get(item.id),item]));
        objectManager.setFilter(items === db ? null : feature => visibleItemsById.has(feature.id));
      },
      marks() {
        const next = new Set([...picked.keys()].map(id => pinBySurface.get(id)).filter(Boolean));
        if (active && pinBySurface.has(active.id)) next.add(pinBySurface.get(active.id));
        for (const id of marked) if (!next.has(id)) objectManager.objects.setObjectOptions(id,{iconImageHref:icon});
        for (const id of next) if (!marked.has(id)) objectManager.objects.setObjectOptions(id,{iconImageHref:markedIcon});
        marked = next;
      },
      overview(items) {
        if (items === db) { fitBounds(objectManager.getBounds()); return; }
        if (items.length === 1) { map.setCenter(items[0].loc,11,{duration:getDuration()}); return; }
        if (items.length) {
          const bounds = [[90,180],[-90,-180]];
          for (const {loc:[lat,lon]} of items) {
            bounds[0][0] = Math.min(bounds[0][0],lat); bounds[0][1] = Math.min(bounds[0][1],lon);
            bounds[1][0] = Math.max(bounds[1][0],lat); bounds[1][1] = Math.max(bounds[1][1],lon);
          }
          fitBounds(bounds);
        }
      },
      center(loc,zoom) { map.setCenter(loc,zoom,{duration:getDuration()}); },
      zoom(delta) { map.setZoom(Math.max(2,Math.min(19,map.getZoom() + delta))); },
      range(loc,km,fit) {
        if (!loc) {
          if (radiusFeature) map.geoObjects.remove(radiusFeature);
          if (addressMarker) map.geoObjects.remove(addressMarker);
          radiusFeature = addressMarker = null;
          return;
        }
        if (radiusFeature) {
          radiusFeature.geometry.setCoordinates(loc);
          radiusFeature.geometry.setRadius(km * 1000);
          addressMarker.geometry.setCoordinates(loc);
        } else {
          radiusFeature = new api.Circle([loc,km * 1000],{}, {fillColor:'#70768022',strokeColor:'#557846',strokeWidth:1.2,interactiveZIndex:false});
          addressMarker = new api.Placemark(loc,{}, {iconLayout:addressBadge,zIndex:1400,openBalloonOnClick:false,interactiveZIndex:false});
          map.geoObjects.add(radiusFeature);
          map.geoObjects.add(addressMarker);
        }
        if (fit) fitBounds(radiusFeature.geometry.getBounds());
      }
    };
  }

  async function visitorLocation(api,provider) {
    if (!api?.geolocation) return null;
    const result = await limit(api.geolocation.get({provider,autoReverseGeocode:false,mapStateAutoApply:false}),4800).catch(() => null);
    const point = result?.geoObjects.get(0);
    const loc = point?.geometry?.getCoordinates();
    return Array.isArray(loc) && loc.length === 2 && loc.every(Number.isFinite) ? {loc,point,source:provider} : null;
  }
  let filteredItems = null;
  function drawPins() {
    const items = search ? found : citySelection?.items || network;
    if (filteredItems !== items) {
      filteredItems = items;
      window.filteredScreensList = items.map(item => window.screensById[item.id]);
    }
    mapAdapter?.visible(items);
    mapAdapter?.marks();
  }
  Promise.all([map2Ready,inventoryReady]).then(([api,db]) => {
    network = db || [];
    mapNode.dataset.screenCount = String(network.length);
    coverage();
    if (!api) { status('Не удалось загрузить Яндекс Карты.'); return; }
    mapAdapter = makeMap(api,network);
    drawPins();
    if (search) drawSearchArea(mapAdapter,search,Number(el('radius').value),true);
    else if (!userMovedMap) mapAdapter.overview(citySelection?.items || network);
    if (!db) status('Не удалось загрузить каталог экранов Wildberries.');
  }).catch(error => {
    console.error('Не удалось настроить Яндекс Карту WB.',error);
    status('Не удалось настроить карту экранов.');
  });

  function renderList() {
    const list = el('list');
    const focused = document.activeElement;
    const focusId = list.contains(focused) && focused?.classList.contains('lw-result-pick') ? focused.dataset.screen : null;
    const hasFound = found.length > 0;
    const hasPicked = leadSelectionMode === 'manual' && picked.size > 0;
    const fragment = document.createDocumentFragment();
    for (const item of found.slice(0, shown)) {
      const row = document.createElement('li');
      const button = document.createElement('button');
      const name = document.createElement('span');
      const info = document.createElement('small');
      row.className = 'lw-result-row';
      button.type = 'button'; button.className = 'lw-result'; button.dataset.id = item.id;
      button.setAttribute('aria-current', String(item.id === active?.id));
      name.textContent = item.name; info.textContent = distanceLabel(item.distance) + (picked.has(item.id) ? ' · В расчёте' : '');
      button.append(name, info); button.addEventListener('click', () => select(item, true));
      const pick = selectionControl(item, true);
      pick.classList.add('lw-result-pick');
      row.append(button, pick); fragment.append(row);
    }
    list.replaceChildren(fragment);
    list.hidden = !hasFound;
    el('results').hidden = !hasFound && !hasPicked;
    el('results').querySelector('.lf-result-actions').hidden = !hasFound;
    el('more').hidden = found.length <= shown;
    el('results-jump').hidden = !hasFound;
    el('results-quote').hidden = !hasFound;
    el('results-quote').classList.toggle('wb-primary', !hasPicked);
    el('results-quote').classList.toggle('wb-secondary', hasPicked);
    el('results-quote-picked').classList.toggle('wb-primary', hasPicked);
    el('results-quote-picked').classList.toggle('wb-secondary', !hasPicked);
    el('results-quote').textContent = 'Получить расчёт · ' + countLabel(found.length);
    el('results-quote-picked').hidden = !hasPicked;
    el('results-quote-picked').textContent = 'Рассчитать выбранные · ' + countLabel(picked.size);
    if (focusId) [...list.querySelectorAll('.lw-result-pick')].find(button => button.dataset.screen === focusId)?.focus({preventScroll:true});
  }
  function focusListItem(id) {
    return Array.from(el('list').querySelectorAll('.lw-result')).find(button => button.dataset.id === id);
  }
  function renderCard() {
    const wrap = el('detail');
    wrap.dataset.state = active ? 'selected' : 'intro';
    el('detail-title').textContent = active ? screenAddress(active) : config.place;
    el('detail-meta').textContent = [distanceLabel(active?.distance), active?.kind].filter(Boolean).join(' · ');
    const fields = config.cardFields.flatMap(([label,key]) => {
      const value = readField(active?.details,key);
      if (value === '' || value == null) return [];
      return [label + ' · ' + (typeof value === 'number' ? fullNumber.format(value) : value)];
    });
    el('detail-facts').textContent = fields.join(' · ');
    const figure = root.querySelector('.wb-screen-photo');
    const url = publicUrl(active?.photoUrl || (isPost ? config.gallery[0]?.url : ''));
    figure.hidden = !url;
    if (url) figure.querySelector('img').src = url;
    figure.querySelector('figcaption').textContent = isPost ? 'Архивное фото размещения' : 'Фото поверхности';
    el('detail-photo').hidden = !url;
    let specLink = wrap.querySelector('.wave-spec');
    if (!specLink) {
      specLink = document.createElement('a');
      specLink.className = 'wave-spec';
      specLink.textContent = 'Техническое задание';
      specLink.target = '_blank'; specLink.rel = 'noopener noreferrer';
      el('detail-facts').after(specLink);
    }
    const spec = publicUrl(active?.details.creativeSpec?.url);
    specLink.hidden = !spec;
    if (spec) specLink.href = spec;
    const sides = el('side-list');
    const siblings = !isPost && active ? (search ? found : citySelection?.items || network)
      .filter(item => item.loc[0] === active.loc[0] && item.loc[1] === active.loc[1]) : [];
    sides.hidden = siblings.length < 2;
    sides.replaceChildren(...(siblings.length < 2 ? [] : siblings.map(item => {
      const row = document.createElement('div');
      const show = document.createElement('button');
      show.type = 'button'; show.className = 'lf-glass';
      show.textContent = (item.side ? 'Сторона ' + item.side + ' · ' : '') + item.gid;
      show.setAttribute('aria-current', String(item.id === active.id));
      show.addEventListener('click', () => select(item,false));
      row.append(show,selectionControl(item,true));
      return row;
    })));
    el('add').hidden = !active;
    el('dismiss').hidden = !active;
    el('add').textContent = active && picked.has(active.id) ? 'Убрать из расчёта' : 'Добавить к расчёту';
    el('card-open').hidden = !active || !picked.size;
    el('single-quote').hidden = !active;
  }
  function select(item, reveal) {
    const wasList = document.activeElement?.classList.contains('lw-result');
    active = item; renderCard(); renderList(); drawPins();
    if (wasList) focusListItem(item.id)?.focus({ preventScroll:true });
    if (reveal) {
      const detail = el('detail');
      el('detail-title').focus({preventScroll:true});
      const bounds = detail.getBoundingClientRect();
      const header = root.querySelector('.lw-header-shell')?.getBoundingClientRect().bottom ?? 0;
      if (bounds.top < Math.max(0, header) || bounds.bottom > document.documentElement.clientHeight) {
        detail.scrollIntoView({block:'center',behavior:reducedMotion() ? 'auto' : 'smooth'});
      }
    }
  }
  function updateBasket() {
    el('count').textContent = picked.size;
    el('open').hidden = !picked.size;
    renderCard();
  }
  function previewQuote() {
    if (!picked.size) return;
    const selection = [...picked.values()];
    const dialog = el('dialog');
    const list = el('quote-list');
    el('area').textContent = leadArea(selection) || 'Выбранные точки';
    const rows = document.createDocumentFragment();
    selection.forEach((screen, index) => {
      const row = document.createElement('li');
      const address = document.createElement('span');
      const remove = document.createElement('button');
      row.className = 'wb-basket-row';
      address.textContent = [screen.city, screen.name].filter(Boolean).join(', ');
      remove.type = 'button';
      remove.className = 'lf-glass wb-basket-remove';
      remove.textContent = 'Убрать';
      remove.setAttribute('aria-label', 'Убрать экран из подборки: ' + address.textContent);
      remove.addEventListener('click', () => {
        togglePicked(screen);
        if (!picked.size) {
          dialog.close();
          (focusListItem(screen.id) || el('address')).focus();
          return;
        }
        previewQuote();
        list.querySelectorAll('button')[Math.min(index,picked.size-1)]?.focus();
      });
      row.append(address, remove);
      rows.append(row);
    });
    list.replaceChildren(rows);
    if (!dialog.open) dialog.showModal();
  }
  function renderSearch(db, focus) {
    const km = Number(el('radius').value);
    search.distances ||= near(db,search.loc,Infinity);
    found = search.distances.filter(item => item.distance <= km * 1000);
    if (leadSelectionMode === 'radius') replacePicked(found);
    shown = 3;
    active = active ? found.find(item => item.id === active.id) || null : null;
    const nearest = search.distances[0];
    const result = found.length ? countLabel(found.length)
      : 'В радиусе ' + radiusLabel(km) + ' конструкций нет.' + (nearest ? ' Ближайшая — в ' + distanceLabel(nearest.distance) + '.' : '');
    root.querySelector('#wb-expand-radius').hidden = Boolean(found.length || !nearest || nearest.distance > Number(el('radius').max) * 1000);
    status(search.address + ' · ' + radiusLabel(km) + ' · ' + result);
    coverage();
    renderList(); renderCard(); drawPins();
    updateTable(true); updateLeadSummary();
    if (mapAdapter) drawSearchArea(mapAdapter,search,km,focus);
  }

  function clearSearch() {
    search = null;
    active = null;
    found = [];
    if (leadSelectionMode === 'radius') replacePicked(found);
    root.querySelector('#wb-expand-radius').hidden = true;
    delete mapNode.dataset.searchRadius;
    delete mapNode.dataset.searchCenter;
    coverage();
    renderList(); renderCard(); drawPins();
    updateTable(true); updateLeadSummary();
    mapAdapter?.range(null);
  }
  function openMapSearch() {
    const anchor = root.querySelector('.lw-map-search-fields');
    anchor.scrollIntoView({block:'start',behavior:'instant'});
    el('address').focus({preventScroll:true});
  }
  root.querySelectorAll('[data-wb-map]:not(#kp-submit-form [data-wb-map])').forEach(control => control.addEventListener('click', event => {
    event.preventDefault();
    openMapSearch();
  }));
  root.querySelectorAll('[data-wb-lead]').forEach(control => control.addEventListener('click', event => {
    event.preventDefault();
    jumpToLead('auto');
  }));
  el('results-jump').addEventListener('click', event => {
    event.preventDefault();
    el('results-section').scrollIntoView({block:'start',behavior:reducedMotion()?'instant':'smooth'});
  });
  el('results-quote').addEventListener('click', () => jumpToLead('found'));
  el('results-quote-picked').addEventListener('click', () => jumpToLead('selected'));

  const addressWords = text => String(text).toLowerCase().replace(/ё/g, 'е').match(/[а-яa-z0-9]+/g) || [];
  const addressTypes = new Set('г город улица ул проспект пр пер переулок площадь пл шоссе тупик проезд бульвар бул набережная наб д дом'.split(' '));
  const searchForm = el('search');
  const mapAddress = el('address');
  const heroSearch = root.querySelector('#wb-hero-search');
  const heroAddress = root.querySelector('#wb-hero-address');
  const searchInputs = [mapAddress, heroAddress];
  let addressEdited = false;

  const screenAddress = screen => {
    const city = screen.city.trim().replace(/^г\.\s*/i, '');
    return addressWords(screen.name).join(' ').startsWith(addressWords(city).join(' ') + ' ')
      ? screen.name : [city, screen.name].filter(Boolean).join(', ');
  };
  const clearButtons = searchInputs.map(input => root.querySelector('[data-wb-clear="' + input.id + '"]'));
  function syncAddress(value) {
    for (const [index,input] of searchInputs.entries()) {
      input.value = value;
      clearButtons[index].hidden = !value.trim();
    }
  }
  function findFromHero() {
    root.querySelector('#wb-map-section').scrollIntoView({block:'start',behavior:reducedMotion() ? 'instant' : 'smooth'});
    searchForm.requestSubmit();
  }
  heroSearch.addEventListener('submit', event => {
    event.preventDefault();
    syncAddress(heroAddress.value.trim());
    findFromHero();
  });
  for (const [index,input] of searchInputs.entries()) {
    input.addEventListener('input', () => {
      addressEdited = true;
      syncAddress(input.value);
    });
    input.addEventListener('search', () => syncAddress(input.value));
    clearButtons[index].addEventListener('click', () => {
      addressEdited = true;
      const city = citySelection;
      showArea(city);
      syncAddress('');
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.focus();
    });
  }

  function addressQuery(value) {
    const raw = value.trim().replace(/(?:,\s*|\s+)(?:кв(?:артира)?|офис|подъезд|помещение|этаж)(?:\.|\s+).*$/i,'');
    const query = cityKey(raw);
    const namedCity = (cities || []).filter(entry => {
      const name = cityKey(entry.name);
      return query === name || query.startsWith(name + ',') || query.startsWith(name + ' ');
    }).sort((a,b) => b.name.length-a.name.length)[0];
    const prefix = raw.match(/^(?:г\.?\s+|город\s+)?([^,]+),\s*/i);
    const namedLocality = namedCity?.name || (prefix && /\p{L}{2}/u.test(raw.slice(prefix[0].length)) &&
      !/\d/.test(prefix[1]) && !addressWords(prefix[1]).some(word => addressTypes.has(word)) ? prefix[1].trim() : '');
    const city = namedCity || (!namedLocality ? citySelection : null);
    const locality = namedLocality || city?.name || '';
    const address = namedCity ? raw.replace(/^(?:г\.?\s+|город\s+)/i,'').slice(namedCity.name.length).replace(/^[,\s]+/,'')
      : namedLocality ? raw.slice(prefix[0].length) : raw;
    const house = address.match(/(?:^|[\s,])(?:д\.?\s*)?(\d+[а-яa-z]?(?:\s*(?:к(?:орп\.?|орпус)?|[kсc/-])\s*\d+[а-яa-z]?)?)$/i);
    const street = (house ? address.slice(0,house.index) : address).replace(/[,\s]+$/,'');
    return { city, locality, address, street, house:house?.[1].toLowerCase().replace(/\s/g,'').replace(/корпус|корп\.?|k/g,'к') || '' };
  }

  map2Ready.then(api => {
    if (!api?.SuggestView) return;
    const inputs = [...searchInputs, ...root.querySelectorAll('#inline-submit-form [name=area],#kp-submit-form [name=area]')];
    for (const input of inputs) {
      const view = new api.SuggestView(input.id,{results:7,zIndex:10000,offset:[0,6]});
      if (!searchInputs.includes(input)) continue;
      view.events.add('select', event => {
        addressEdited = true;
        syncAddress(event.get('item')?.value || input.value);
        if (input === heroAddress) findFromHero();
        else searchForm.requestSubmit();
      });
    }
  }).catch(error => console.error('Не удалось подключить Яндекс Подсказки WB.',error));

  searchForm.addEventListener('submit',async event => {
    event.preventDefault();
    const address = mapAddress.value.trim();
    if (!address) return;
    addressEdited = true;
    syncAddress(address);
    const current = ++ticket;
    el('near-me').disabled = false;
    el('find').disabled = true;
    el('find-text').textContent = 'Ищем…';
    status('Ищем адрес и ближайшие экраны.');
    try {
      const api = await map2Ready;
      if (!api) { if (current === ticket) status('Не удалось загрузить сервис адресов Яндекса.'); return; }
      const geocoding = limit(api.geocode(address),8000);
      const [result,db] = await Promise.all([geocoding,inventoryReady]);
      if (current !== ticket) return;
      if (!db) { status('Не удалось загрузить каталог экранов Wildberries.'); return; }
      const point = result.geoObjects.get(0);
      const loc = point?.geometry?.getCoordinates();
      if (!loc) { status('Адрес не найден. Уточните город, улицу и номер дома.'); return; }
      const label = (point.getAddressLine?.() || address).replace(/^Россия,\s*/i,'');
      syncAddress(label);
      leadSelectionMode = 'radius';
      search = {loc,address:label,enteredAddress:address};
      active = null;
      setCityContext(matchCatalogCity(point,loc),'search');
      renderSearch(db,true);
    } catch (error) {
      if (current !== ticket) return;
      console.warn('Яндекс Геокодер WB не ответил.',error);
      status('Яндекс не смог проверить адрес. Попробуйте ещё раз.');
    } finally {
      if (current === ticket) {
        el('find').disabled = false;
        el('find-text').textContent = 'Найти экраны';
      }
    }
  });
  const radiusInput = el('radius');
  const heroRadius = root.querySelector('#wb-radius');
  const radiusButtons = [...root.querySelectorAll('[data-wb-radius]')];
  const showRadius = () => {
    const value = radiusLabel(Number(radiusInput.value));
    for (const input of [radiusInput,heroRadius]) {
      input.value = radiusInput.value;
      root.querySelector('#' + input.id + '-value').value = value;
      root.querySelector('#' + input.id + '-summary').textContent = value;
      input.setAttribute('aria-valuetext',value);
    }
    radiusButtons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.wbRadius) === Number(radiusInput.value))));
  };
  function setRadius(km) {
    radiusInput.value = String(km);
    showRadius();
    if (search) renderSearch(network,true);
  }
  for (const input of [radiusInput,heroRadius]) input.addEventListener('input',() => setRadius(Number(input.value)));
  radiusButtons.forEach(button => button.addEventListener('click',() => setRadius(Number(button.dataset.wbRadius))));
  root.querySelector('#wb-expand-radius').addEventListener('click',() => {
    const nearest = search?.distances?.[0];
    const step = Number(radiusInput.step);
    if (nearest) setRadius(Math.ceil(nearest.distance / (step * 1000)) * step);
  });
  showRadius();
  function showArea(city = null) {
    ++ticket;
    setCityContext(city);
    clearSearch();
    syncAddress(city ? city.name + ', ' : '');
    el('find').disabled = false; el('find-text').textContent = 'Найти экраны'; el('near-me').disabled = false;
    const items = city?.items || network;
    status('');
    mapAdapter?.overview(items);
  }
  el('network').addEventListener('click', () => showArea());
  const cityDialog = el('city-dialog');
  const cityQuery = el('city-query');
  const cityKey = value => String(value).trim().toLocaleLowerCase('ru').replace(/^(?:г\.\s*|г\s+|город\s+)/, '').replaceAll('ё','е');
  function groupCities(items) {
    const groups = new Map();
    for (const item of items || []) {
      const name = item.city.trim().replace(/^г\.\s*/i, '');
      if (!name) continue;
      const region = item.region.trim();
      const key = cityKey(name) + '|' + cityKey(region);
      if (!groups.has(key)) groups.set(key,{name, region, items:[]});
      groups.get(key).items.push(item);
    }
    return [...groups.values()].sort((a,b) => b.items.length-a.items.length || a.name.localeCompare(b.name,'ru'));
  }
  let cities = null;
  function setCityContext(city, viewport = city ? 'city' : 'network') {
    citySelection = city;
    mapNode.dataset.viewport = viewport;
    el('city-name').textContent = city?.name || 'Город';
  }
  function matchCatalogCity(point, loc) {
    const localities = point.getLocalities?.() || [];
    const administrativeAreas = point.getAdministrativeAreas?.() || [];
    const names = localities.length ? localities : administrativeAreas;
    for (const name of names) {
      const matches = (cities || []).filter(city => cityKey(city.name) === cityKey(name));
      if (matches.length === 1) return matches[0];
      if (matches.length > 1) {
        const areas = administrativeAreas.map(cityKey);
        const regional = matches.filter(city => areas.includes(cityKey(city.region)));
        if (regional.length === 1) return regional[0];
        let closest = null;
        let distance = Infinity;
        for (const city of regional.length ? regional : matches) {
          for (const item of city.items) {
            const metersAway = meters(loc, item.loc);
            if (metersAway < distance) { closest = city; distance = metersAway; }
          }
        }
        if (closest) return closest;
      }
    }
    return null;
  }
  function closestCatalogCity(loc) {
    let closest = null;
    let distance = 50000;
    for (const city of cities || []) {
      for (const item of city.items) {
        const metersAway = meters(loc,item.loc);
        if (metersAway < distance) { distance = metersAway; closest = city; }
      }
    }
    return closest;
  }
  function renderCities() {
    const query = cityKey(cityQuery.value);
    const matching = query ? cities?.filter(city => cityKey(city.name + ' ' + city.region).includes(query)) : cities?.slice(0,10);
    el('city-caption').textContent = !cities ? 'Загружаем города…' : !matching.length ? 'Города с экранами не найдены' : query ? 'Результаты поиска' : 'Популярные города';
    el('city-list').replaceChildren(...(matching || []).map(city => {
      const button = document.createElement('button');
      const label = document.createElement('span');
      const details = document.createElement('small');
      button.type = 'button';
      button.className = 'lw-city-item';
      label.textContent = city.name;
      details.textContent = [cityKey(city.region) !== cityKey(city.name) && city.region, countLabel(city.items.length)].filter(Boolean).join(' · ');
      button.append(label,details);
      button.addEventListener('click', () => {
        cityDialog.close();
        showArea(city);
        openMapSearch();
      });
      return button;
    }));
  }
  inventoryReady.then(async items => {
    cities = groupCities(items);
    if (cityDialog.open) renderCities();
    if (!cities.length) return;
    const api = await map2Ready;
    for (const provider of ['yandex','browser']) {
      if (ticket || addressEdited || userMovedMap || cityDialog.open) return;
      const location = await visitorLocation(api,provider);
      if (ticket || addressEdited || userMovedMap || cityDialog.open) return;
      if (!location) continue;
      const city = matchCatalogCity(location.point,location.loc) || closestCatalogCity(location.loc);
      setCityContext(city,city ? 'city' : 'visitor');
      drawPins();
      coverage();
      if (city) mapAdapter?.overview(city.items);
      else mapAdapter?.center(location.loc,11);
    }
  });
  el('city-open').addEventListener('click', () => {
    cityQuery.value = '';
    renderCities();
    cityDialog.showModal();
    cityQuery.focus();
  });
  cityQuery.addEventListener('input',renderCities);
  el('city-near').addEventListener('click', () => {
    cityDialog.close();
    openMapSearch();
    el('near-me').click();
  });

  el('more').addEventListener('click', () => { const previous = shown; shown += 5; renderList(); el('list').querySelectorAll('.lw-result')[previous]?.focus(); });
  el('dismiss').addEventListener('click', () => { const focus = active?.id; active = null; renderCard(); renderList(); drawPins(); (focus ? focusListItem(focus) : null)?.focus({ preventScroll: true }); });
  el('add').addEventListener('click', () => { if(active) togglePicked(active); });
  el('open').addEventListener('click', previewQuote);
  el('card-open').addEventListener('click', previewQuote);
  el('minus').addEventListener('click', () => { userMovedMap = true; mapAdapter?.zoom(-1); });
  el('plus').addEventListener('click', () => { userMovedMap = true; mapAdapter?.zoom(1); });

  let bookLoader = null, tableShown = 12;
  const fullNumber = new Intl.NumberFormat('ru-RU');

  function exportReady() {
    if (window.XLSX?.utils) return Promise.resolve(window.XLSX);
    const source = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
    bookLoader ||= loadScript(source, 12000).then(() => {
      if (!window.XLSX?.utils) throw new Error('Библиотека Excel не загрузилась');
      return window.XLSX;
    }).catch(error => { bookLoader = null; throw error; });
    return bookLoader;
  }
  function generateExcelBlob(customList) {
    const list = customList?.length ? customList : window.filteredScreensList;
    if (!list.length) return null;
    const headers = ['№', ...config.excelColumns.map(([label]) => label)];
    const rows = list.map((item,index) => [index + 1, ...config.excelColumns.map(([,key]) => {
      const value = readField(item.properties,key);
      const url = key === 'photoUrl' || key === 'creativeSpec.url' ? publicUrl(value) : '';
      return url ? {t:'s',v:key === 'photoUrl' ? 'Открыть фото' : 'Открыть ТЗ',l:{Target:url}} : value ?? '';
    })]);
    const pins = list.slice(0,40).map(item => `${item.geometry.coordinates[1]},${item.geometry.coordinates[0]},pm2vvm`).join('~');
    rows.push([], ['Карта',{t:'s',v:list.length > 40 ? 'Открыть первые 40 точек' : 'Открыть карту подборки',l:{Target:'https://yandex.ru/maps/?pt='+pins}}]);
    const sheet = XLSX.utils.aoa_to_sheet([headers,...rows]);
    sheet['!cols'] = headers.map((label,index) => ({wch:index ? Math.min(60,Math.max(16,label.length + 4)) : 6}));
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book,sheet,'Подборка');
    return new Blob([XLSX.write(book,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }

  function exportToExcel() {
    const blob = generateExcelBlob();
    if (blob) deliverWorkbook(blob,window.filteredScreensList.length,false);
  }

  async function workbook(items) {
    if (!items.length) return null;
    await exportReady();
    return generateExcelBlob(items.map(item => window.screensById[item.id]));
  }
  function deliverWorkbook(blob, size, selected) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = (selected ? 'Выбранные_' : 'Подборка_') + size + '_экранов.xlsx';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  async function downloadWorkbook(button) {
    const isSelected = button.dataset.lfExport === 'selected';
    if (!(isSelected ? picked.size : found.length)) return;
    button.disabled = true;
    try {
      await exportReady();
      if (!isSelected) { if (found.length) exportToExcel(); return; }
      const items = [...picked.values()];
      const file = await workbook(items);
      if (file) deliverWorkbook(file,items.length,true);
    }
    catch { status('Excel не загрузился. Попробуйте скачать файл ещё раз.'); }
    finally { button.disabled = false; }
  }
  function selectionControl(screen, compact = false) {
    const button = document.createElement('button');
    const selected = picked.has(screen.id);
    button.type = 'button';
    button.className = 'lf-glass';
    button.dataset.screen = screen.id;
    button.textContent = selected ? compact ? 'Убрать' : 'В подборке' : 'Выбрать';
    button.setAttribute('aria-label', (selected && compact ? 'Убрать из подборки' : button.textContent) + ' — ' + screen.name);
    button.setAttribute('aria-pressed', String(selected));
    button.addEventListener('click', () => togglePicked(screen));
    return button;
  }
  function updateTable(reset = false) {
    root.querySelector('#wb-map-summary').hidden = !search;
    if (reset) tableShown = 12;
    const desktop = el('table-body');
    const mobile = el('mobile-results');
    const focused = document.activeElement;
    const focusList = desktop.contains(focused) ? desktop : mobile.contains(focused) ? mobile : null;
    const focusId = focusList && focused.dataset.screen;
    el('results-section').hidden = !found.length;
    el('table-area').textContent = search ? search.address + ' · ' + radiusLabel(Number(el('radius').value)) : '';
    const totals = found.reduce((sum, screen) => ({screens:sum.screens + (screen.screens ?? 0), traffic:sum.traffic + (screen.traffic ?? 0), ots:sum.ots + (screen.ots ?? 0), grp:sum.grp + (numeric(screen.details.grp) ?? 0)}),{screens:0,traffic:0,ots:0,grp:0});
    el('stat-count').textContent = fullNumber.format(found.length);
    el('stat-day').textContent = fullNumber.format(isPost ? totals.screens : totals.ots);
    el('stat-month').textContent = fullNumber.format(isPost ? totals.traffic : totals.grp);
    const note = el('ots-note');
    if (note) note.textContent = isPost ? 'Проходимость отделений указана в посетителях в сутки.' : 'OTS и GRP приведены из каталога оператора.';
    const rows = document.createDocumentFragment();
    const cards = document.createDocumentFragment();
    for (const screen of found.slice(0, tableShown)) {
      const row = document.createElement('tr');
      const metric = isPost ? screen.traffic : screen.ots;
      const ots = Number.isFinite(metric) ? fullNumber.format(metric) : '—';
      const addressButton = document.createElement('button');
      addressButton.type = 'button';
      addressButton.className = 'wb-address-detail';
      addressButton.textContent = screen.name;
      addressButton.addEventListener('click',() => select(screen,true));
      for (const value of [[screen.gid,screen.side].filter(Boolean).join(' / '), addressButton, screen.kind, distanceLabel(screen.distance), ots]) {
        const cell = document.createElement('td');
        cell.append(value);
        row.append(cell);
      }
      const control = document.createElement('td');
      control.append(selectionControl(screen));
      row.append(control);
      rows.append(row);
      const card = document.createElement('article');
      const copy = document.createElement('div');
      const title = addressButton.cloneNode(true);
      title.addEventListener('click',() => select(screen,true));
      const summary = document.createElement('span');
      card.className = 'wb-result-card';
      title.textContent = screen.name;
      summary.textContent = [distanceLabel(screen.distance), screen.side ? 'Сторона ' + screen.side : screen.kind, config.tableStat + ' · ' + ots].filter(Boolean).join(' · ');
      copy.append(title, summary);
      card.append(copy, selectionControl(screen));
      cards.append(card);
    }
    desktop.replaceChildren(rows);
    mobile.replaceChildren(cards);
    if (focusId) [...focusList.querySelectorAll('button')].find(button => button.dataset.screen === focusId)?.focus({preventScroll:true});
    el('table-more').hidden = found.length <= tableShown;
  }
  function replacePicked(items) {
    picked.clear();
    for (const item of items) picked.set(item.id,item);
    updateBasket();
  }

  function refreshLeadSelection() {
    updateBasket(); renderList(); drawPins(); updateTable(); updateLeadSummary();
  }

  function togglePicked(screen) {
    leadSelectionMode = 'manual';
    if (picked.has(screen.id)) picked.delete(screen.id); else picked.set(screen.id, screen);
    refreshLeadSelection();
  }
  function leadArea(list) {
    if (!search || !list.length) return '';
    const foundIds = new Set(found.map(screen => screen.id));
    return list.every(item => foundIds.has(item.id)) ? search.address : '';
  }

  const visibleLeadScreens = 5;
  function leadFileName(list) {
    return list.length === 1 ? `Экран_${list[0].id}.xlsx` : `Подборка_${list.length}_точек.xlsx`;
  }

  function updateLeadSummary() {
    const list = [...picked.values()];
    for (const form of leadForms) {
      const area = form.elements.namedItem('area');
      const pickedPanel = form.querySelector('.wb-lead-selection');
      const addresses = form.querySelector('[data-selection-list]');
      const more = form.querySelector('[data-selection-more]');
      area.closest('label').hidden = Boolean(list.length);
      area.required = !list.length;
      area.disabled = Boolean(list.length);
      if (list.length) setFieldError(area,'');
      pickedPanel.hidden = !list.length;
      pickedPanel.querySelector('[data-selection-title]').textContent = `Выбранные площадки (${list.length})`;
      pickedPanel.querySelector('[data-selection-file]').textContent = list.length ? `Excel приложится автоматически · ${leadFileName(list)}` : '';
      more.hidden = list.length <= visibleLeadScreens;
      if (more.hidden) more.setAttribute('aria-expanded','false');
      const expanded = more.getAttribute('aria-expanded') === 'true';
      more.textContent = expanded ? 'Свернуть список' : `Показать все ${list.length}`;
      const fragment = document.createDocumentFragment();
      for (const [index,screen] of list.slice(0,expanded ? list.length : visibleLeadScreens).entries()) {
        const item = document.createElement('li');
        const label = document.createElement('span');
        const remove = document.createElement('button');
        label.textContent = screenAddress(screen);
        remove.type = 'button';
        remove.textContent = '×';
        remove.setAttribute('aria-label','Удалить площадку ' + label.textContent);
        remove.addEventListener('click',() => {
          togglePicked(screen);
          const buttons = addresses.querySelectorAll('button');
          if (buttons.length) buttons[Math.min(index,buttons.length - 1)].focus();
          else area.focus();
        });
        item.append(label,remove);
        fragment.append(item);
      }
      addresses.replaceChildren(fragment);
    }
  }

  function openLeadModal(title) {
    el('callback-title').textContent = title;
    el('callback-dialog').showModal();
  }

  function jumpToLead(scope, screen = null) {
    if (scope === 'single' && screen) {
      leadSelectionMode = 'manual';
      replacePicked([screen]);
      refreshLeadSelection();
      openLeadModal('Рассчитать размещение');
      return;
    }
    if (scope === 'found') {
      leadSelectionMode = 'radius';
      replacePicked(found);
      refreshLeadSelection();
    }
    el('request-title').focus({preventScroll:true});
    el('request').scrollIntoView({block:'start',behavior:reducedMotion() ? 'instant' : 'smooth'});
  }
  function blobToBase64(blob) {
    return new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(String(reader.result).split(',',2)[1]);
      reader.readAsDataURL(blob);
    });
  }

  function validPhone(value) {
    const digits = value.replace(/\D/g,'');
    return /^\+?[0-9\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
  }
  const missingText = {
    name:'Укажите имя.',
    phone:'Укажите телефон.',
    email:'Укажите почту.',
    company:'Укажите название бизнеса.',
    area:'Укажите адрес или район.',
    personalDataConsent:'Подтвердите согласие на обработку данных.'
  };
  function fieldError(input) {
    if (input.disabled) return '';
    const filled = input.type === 'checkbox' ? input.checked : input.value.trim();
    if (input.required && !filled) return missingText[input.name];
    if (input.name === 'phone' && !validPhone(input.value.trim())) return 'Проверьте количество цифр в номере.';
    if (input.name === 'email' && input.validity.typeMismatch) return 'Введите почту в формате name@company.ru.';
    return '';
  }
  function setFieldError(input,message) {
    const hint = document.getElementById(input.getAttribute('aria-describedby'));
    hint.textContent = message;
    hint.hidden = !message;
    if (message) input.setAttribute('aria-invalid','true');
    else input.removeAttribute('aria-invalid');
  }
  function validateLead(fields) {
    let firstInvalid = null;
    for (const input of fields) {
      const error = fieldError(input);
      setFieldError(input,error);
      if (error && !firstInvalid) firstInvalid = input;
    }
    firstInvalid?.focus();
    return !firstInvalid;
  }
  function isClientSpamBot(name, email, honeypot, fillTime) {
      const cleanName = String(name || "").trim();
      const cleanEmail = String(email || "").trim().toLowerCase();

      if (honeypot && String(honeypot).trim() !== "") return true;
      if (fillTime < 2500) return true;

      const chaoticCaseRegex = /([a-z]+[A-Z]+){2,}|[a-z][A-Z]{2,}/;
      if (chaoticCaseRegex.test(cleanName)) return true;

      const longLatinRegex = /^[a-zA-Z]{14,}$/;
      if (longLatinRegex.test(cleanName)) return true;

      if (cleanEmail.endsWith("@gmail.com")) {
          const localPart = cleanEmail.split("@")[0];
          const dots = localPart.match(/\./g);
          if (dots && dots.length >= 3) return true;
      }

      return false;
  }


  const leadForms = [...root.querySelectorAll('#inline-submit-form,#kp-submit-form')];

  function getFormTrackingData(form) {
    const submission = form.elements.namedItem('submissionId');
    const attribution = form.elements.namedItem('attribution');
    form.dataset.submissionId ||= submission?.value.trim() || crypto.randomUUID();
    return {
      submissionId:form.dataset.submissionId,
      attribution:attribution?.value || {landing:location.pathname}
    };
  }

  function initCrmTrackingForms(refreshAttribution = false) {
    const tracking = window.ZMediaCrmTracking;
    if (typeof tracking?.attach !== 'function') return;
    for (const form of leadForms) {
      if (refreshAttribution) form.elements.namedItem('attribution')?.remove();
      tracking.attach(form,{allowSessionStorage:window.ZMediaCookieChoice?.() === true});
    }
  }

  function initCookieBanner() {
    const banners = root.querySelectorAll('[data-zmedia-cookie-banner]');
    const banner = banners[0];
    Array.from(banners).slice(1).forEach(item => item.remove());
    if (!banner || window.ZMediaCookieChoice) return;

    const key = 'zmedia_cookie_accepted';
    let choice = null;
    let settingsButton = null;
    try {
      const saved = localStorage.getItem(key);
      if (saved === '0' || saved === '1') choice = saved;
    } catch {}
    window.ZMediaCookieChoice = () => choice === '1';
    banner.hidden = choice !== null;

    root.addEventListener('click',event => {
      const opener = event.target.closest('[data-zmedia-cookie-settings]');
      if (opener) {
        settingsButton = opener;
        banner.hidden = false;
        banner.querySelector('button').focus();
        return;
      }
      const button = event.target.closest('[data-zmedia-cookie-choice]');
      if (!button || !banner.contains(button)) return;
      const previous = choice;
      choice = button.dataset.zmediaCookieChoice;
      let saved = false;
      try { localStorage.setItem(key,choice); saved = true; } catch {}
      banner.hidden = true;
      settingsButton?.focus();
      if (previous === '1' && choice === '0') {
        try { sessionStorage.removeItem('zmedia-crm-attribution'); } catch {}
        if (saved) { location.reload(); return; }
      }
      if (previous !== choice) initCrmTrackingForms(true);
    });
  }

  initCookieBanner();
  const trackingReady = (window.ZMediaCrmTracking ? Promise.resolve() : loadScript(leadConfig.tracking))
    .then(() => initCrmTrackingForms()).catch(() => {});

  function initMetrika() {
    if (typeof window.ym === 'function') return;
    window.ym = function () { (window.ym.a ||= []).push(arguments); };
    window.ym.l = Date.now();
    window.ym(leadConfig.metricId,'init',{defer:true});
    loadScript('https://mc.yandex.ru/metrika/tag.js').catch(() => {});
  }
  if (!testPage) initMetrika();

  function showLeadStatus(message,state,text) {
    message.dataset.state = state;
    message.textContent = text;
    message.hidden = false;
  }

  async function sendLead(form,payload) {
    const simulated = 'data:application/json,' + encodeURIComponent(JSON.stringify({result:'success',accepted:true,submissionId:payload.submissionId}));
    const endpoint = testPage ? simulated : config.endpoint;
    if (!endpoint) throw new Error('Не настроен обработчик заявки');
    const response = await fetch(endpoint, {
      method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(payload)
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.accepted !== true || !payload.submissionId || result.submissionId !== payload.submissionId) throw new Error('Заявка не принята');
    if (!testPage &&
        form.dataset.reportedWbSubmission !== payload.submissionId && typeof window.ym === 'function') {
      form.dataset.reportedWbSubmission = payload.submissionId;
      try { window.ym(leadConfig.metricId,'reachGoal',leadConfig.goal); } catch {}
    }
  }

  el('callback-open').addEventListener('click',() => openLeadModal('Позвоните мне'));
  for (const form of leadForms) {
    const modal = form.id === 'kp-submit-form';
    const input = name => form.elements.namedItem(name);
    const fields = Object.keys(missingText).map(input);
    const submit = form.querySelector('button[type=submit]');
    const message = el(modal ? 'callback-status' : 'lead-status');
    submit.disabled = false;
    if (modal) form.querySelector('[data-wb-map]').addEventListener('click',event => {
      event.preventDefault();
      el('callback-dialog').close();
      openMapSearch();
    });
    const more = form.querySelector('[data-selection-more]');
    more.addEventListener('click',() => {
      more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded') !== 'true'));
      updateLeadSummary();
    });
    form.querySelector('[data-selection-clear]').addEventListener('click',() => {
      leadSelectionMode = 'manual';
      picked.clear();
      refreshLeadSelection();
      input('area').focus();
    });
    for (const field of fields) {
      const revalidate = () => {
        if (field.hasAttribute('aria-invalid')) setFieldError(field,fieldError(field));
        if (message.dataset.state === 'success') message.hidden = true;
      };
      field.addEventListener('input',revalidate);
      field.addEventListener('change',revalidate);
    }
    form.addEventListener('submit',async event => {
      event.preventDefault();
      if (submit.disabled) return;
      message.hidden = true;
      if (!validateLead(fields)) return;
      const name = input('name').value.trim();
      const email = input('email').value.trim();
      const honeypot = input('honeypot').value;
      const fillTime = Date.now() - window.formLoadedAt;
      if (isClientSpamBot(name,email,honeypot,fillTime)) {
        if (!honeypot.trim()) showLeadStatus(message,'error',fillTime < 2500
          ? 'Подождите несколько секунд и попробуйте ещё раз.' : 'Проверьте имя и почту или свяжитесь с нами по телефону.');
        return;
      }
      const activeList = [...picked.values()];
      const single = activeList.length === 1 ? activeList[0] : null;
      const clientAddress = activeList.length ? search?.enteredAddress || '' : input('area').value.trim();
      const selectedScreens = activeList.slice(0,500).map(item => ({
        gid:item.gid,side:item.side,address:item.name,city:item.city,platform:config.platform
      }));
      const platformTitle = config.platform;
      const payload = {
        name, company:input('company').value.trim(), phone:input('phone').value.trim(), telegram:'', email,
        clientAddresses:clientAddress ? [clientAddress] : [],
        selectedScreens, addresses:selectedScreens.map(item => item.address),
        city:selectedScreens[0]?.city || addressQuery(clientAddress).locality || clientAddress.split(',')[0].trim(),
        source:testPage ? config.source + ' · тест' : config.source, formPath:testPage ? config.formPath + '-test' : config.formPath, productionFormPath:config.formPath, testMode:testPage, formId:form.id,
        personalDataConsent:input('personalDataConsent').value, honeypot, fillTime,
        platform:single ? `${platformTitle} (Экран ID: ${single.id} — ${single.name})` : platformTitle,
        selectedScreenId:single?.gid || '', selectedScreenAddress:single?.name || '', count:activeList.length,
        fileBase64:null, fileName:leadFileName(activeList)
      };
      submit.disabled = true;
      showLeadStatus(message,'pending','Отправляем заявку…');
      try {
        const [file] = await Promise.all([workbook(activeList),trackingReady]);
        if (file) payload.fileBase64 = await blobToBase64(file);
        Object.assign(payload,getFormTrackingData(form));
        await sendLead(form,payload);
        form.reset();
        delete form.dataset.submissionId;
        const submission = input('submissionId');
        if (submission) submission.value = crypto.randomUUID();
        updateLeadSummary();
        showLeadStatus(message,'success', testPage ? 'Тестовая заявка проверена.' : 'Спасибо! Заявка отправлена. Мы свяжемся с вами по указанным контактам.');
      } catch {
        showLeadStatus(message,'error','Не удалось отправить заявку. Попробуйте ещё раз.');
      } finally {
        submit.disabled = false;
      }
    });
  }
  updateLeadSummary();
  root.querySelectorAll('[data-lf-export]').forEach(button => button.addEventListener('click', () => downloadWorkbook(button)));
  root.querySelectorAll('[data-lf-quote="found"]').forEach(button => button.addEventListener('click', () => jumpToLead('found')));
  el('quote-request').addEventListener('click', event => { event.preventDefault(); el('dialog').close(); jumpToLead('selected'); });
  el('single-quote').addEventListener('click', () => { if(active) jumpToLead('single',active); });
  el('table-more').addEventListener('click', () => { tableShown += 12; updateTable(); });
  const galleryRail = el('gallery');
  const photoButtons = Array.from(galleryRail.querySelectorAll('[data-lf-photo]'));
  const galleryDialog = el('photo-dialog');
  const galleryImage = el('photo-view');
  let activePhoto = 0;
  const showPhoto = index => {
    activePhoto = (index + photoButtons.length) % photoButtons.length;
    const button = photoButtons[activePhoto];
    const thumb = button.querySelector('img');
    galleryImage.src = thumb.currentSrc || thumb.src;
    galleryImage.alt = thumb.alt;
    el('photo-view-counter').value = (activePhoto + 1) + ' / ' + photoButtons.length;
    el('photo-description').textContent = button.classList.contains('lf-photo-visual') ? 'Визуализация · ' + thumb.alt : thumb.alt;
  };
  photoButtons.forEach((button, index) => button.addEventListener('click', () => {
    showPhoto(index);
    galleryDialog.showModal();
  }));
  root.querySelector('.wave-detail-image').addEventListener('click', () => el('detail-photo').click());
  el('detail-photo').addEventListener('click', () => {
    const photo = root.querySelector('.wb-screen-photo img');
    if (!photo.src) return;
    galleryImage.src = photo.src; galleryImage.alt = photo.alt;
    el('photo-description').textContent = 'Фото поверхности';
    galleryDialog.showModal();
  });
  el('screen-photo').addEventListener('click', () => {
    showPhoto(0);
    galleryDialog.showModal();
  });
  galleryDialog.addEventListener('click', event => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  el('photo-view-prev').addEventListener('click', () => showPhoto(activePhoto - 1));
  el('photo-view-next').addEventListener('click', () => showPhoto(activePhoto + 1));
  galleryDialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(activePhoto + (event.key === 'ArrowRight' ? 1 : -1));
  });
  let photoTouch = null;
  galleryImage.addEventListener('touchstart', event => {
    photoTouch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  galleryImage.addEventListener('touchend', event => {
    if (!photoTouch) return;
    const touch = event.changedTouches[0];
    const x = touch.clientX - photoTouch.clientX;
    const y = touch.clientY - photoTouch.clientY;
    photoTouch = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) showPhoto(activePhoto + (x < 0 ? 1 : -1));
  }, {passive:true});
  const railPrev = el('photo-prev');
  const railNext = el('photo-next');
  const checkRail = () => {
    railPrev.disabled = galleryRail.scrollLeft <= 2;
    railNext.disabled = galleryRail.scrollLeft >= galleryRail.scrollWidth - galleryRail.clientWidth - 2;
  };
  const advancePhoto = direction => {
    if (photoButtons.length < 2) return;
    const step = photoButtons[1].offsetLeft - photoButtons[0].offsetLeft;
    galleryRail.scrollBy({left:step * direction, behavior:reducedMotion() ? 'auto' : 'smooth'});
  };
  galleryRail.addEventListener('scroll', checkRail, {passive:true});
  window.addEventListener('resize', checkRail, {passive:true});
  railPrev.addEventListener('click', () => advancePhoto(-1));
  railNext.addEventListener('click', () => advancePhoto(1));
  checkRail();
  function openWbFaqFromHash() {
    const item = document.getElementById(location.hash.slice(1));
    if (!item?.matches('details.lf-faq') || !root.contains(item)) return;
    item.open = true;
    requestAnimationFrame(() => item.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange',openWbFaqFromHash);
  openWbFaqFromHash();
  el('platforms').querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{el('platforms').open=false;}));
  el('near-me').addEventListener('click', async () => {
    const current = ++ticket;
    el('near-me').disabled = true;
    el('find').disabled = false; el('find-text').textContent = 'Найти экраны';
    clearSearch();
    status('Определяем местоположение…');
    try {
      const [api,db] = await Promise.all([map2Ready,inventoryReady]);
      const approximate = await visitorLocation(api,'yandex');
      if (current !== ticket) return;
      const location = await visitorLocation(api,'browser') || approximate;
      if (current !== ticket) return;
      if (!location || !db) throw new Error('Нет координат или списка экранов');
      const nearest = near(db, location.loc, 10)[0]?.city.trim().replace(/^г\.\s*/i, '');
      const source = location.source === 'browser' ? 'Моё местоположение' : 'Приблизительное местоположение';
      const address = nearest ? source + ' · ' + nearest : source;
      syncAddress('');
      clearSearch();
      leadSelectionMode = 'radius';
      search = {loc:location.loc,address};
      setCityContext(nearest ? matchCatalogCity({getLocalities:()=>[nearest]}, location.loc) : null, 'search');
      active = null;
      renderSearch(db,true);
    } catch {
      if (current === ticket) status('Не удалось определить местоположение. Введите адрес.');
    } finally {
      if (current === ticket) el('near-me').disabled = false;
    }
  });
const stepButtons = [...root.querySelectorAll('[data-wb-step]')];
  const playSteps = root.querySelector('[data-wb-step-play]');
  let stepTimer = null;

  function showStep(index) {
    stepButtons.forEach((button, current) => {
      button.setAttribute('aria-pressed', String(current === index));
      root.querySelector('#' + button.getAttribute('aria-controls')).hidden = current !== index;
    });
  }

  function stopSteps() {
    clearTimeout(stepTimer);
    stepTimer = null;
    playSteps.setAttribute('aria-pressed', 'false');
    playSteps.textContent = 'Показать шаги по очереди';
  }

  function playStep(index) {
    showStep(index);
    stepTimer = setTimeout(() => {
      if (index === stepButtons.length - 1) stopSteps();
      else playStep(index + 1);
    }, 4200);
  }

  stepButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      stopSteps();
      showStep(index);
    });
  });
  playSteps.addEventListener('click', () => {
    if (stepTimer !== null) {
      stopSteps();
      return;
    }
    playSteps.setAttribute('aria-pressed', 'true');
    playSteps.textContent = 'Остановить показ';
    playStep(0);
  });
  if (!reducedMotion() && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(entry.target.id === 'lw-steps' ? 'lf-process-start' : 'lf-benefits-start');
        observer.unobserve(entry.target);
      }
    }, {threshold:.28});
    reveal.observe(el('steps'));
  }
})();

(() => {
  const page = document.getElementById('lights-wb');
  const hero = page.querySelector('#lw-stage');
  const map = page.querySelector('#wb-map-section');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showMap() {
    map.scrollIntoView({ block:'start', behavior:motion.matches ? 'instant' : 'smooth' });
  }

  hero.querySelectorAll('[data-wb-hero-action]').forEach(button => {
    button.addEventListener('click', () => {
      showMap();
      page.querySelector('#' + button.dataset.wbHeroAction).click();
    });
  });

  const planCity = page.querySelector('#wb-plan-city');
  const planCount = page.querySelector('#wb-plan-count');
  const cityName = page.querySelector('#lw-city-name');
  const selectionCount = page.querySelector('#lw-count');
  function syncPlan() {
    const city = cityName.textContent.trim();
    planCity.textContent = city && city !== 'Город' ? city + ' · ' : '';
    planCount.textContent = selectionCount.textContent.trim() || '0';
  }
  const planObserver = new MutationObserver(syncPlan);
  for (const source of [cityName, selectionCount]) {
    planObserver.observe(source, { childList:true, characterData:true, subtree:true });
  }
  syncPlan();

  const plane = hero.querySelector('.wb-hero-plane');
  const videos = [...plane.querySelectorAll('video')];
  const clips = config.clips;
  const horizontal = config.heroScreenOrientation === 'horizontal';
  const [screenWidth,screenHeight] = horizontal ? [800,400] : [270,480];
  const slot = hero.querySelector('.wb-ad-slot');
  slot.style.width = screenWidth + 'px';
  slot.style.height = screenHeight + 'px';
  if (horizontal) page.classList.add('wave-wide');
  // Unit-square perspective map, adjusted for the original design coordinate space.
  const [a,b,c,d] = config.frame.map(([x,y]) => [x * 2720,y * 1530]);
  const dx1=b[0]-d[0], dx2=c[0]-d[0], dy1=b[1]-d[1], dy2=c[1]-d[1];
  const dx3=a[0]-b[0]-c[0]+d[0], dy3=a[1]-b[1]-c[1]+d[1];
  const determinant=dx1*dy2-dx2*dy1;
  const g=(dx3*dy2-dx2*dy3)/determinant, h=(dx1*dy3-dx3*dy1)/determinant;
  hero.querySelector('.wb-ad-slot').style.transform = `matrix3d(${[(b[0]-a[0]+g*b[0])/screenWidth,(b[1]-a[1]+g*b[1])/screenWidth,0,g/screenWidth,(c[0]-a[0]+h*c[0])/screenHeight,(c[1]-a[1]+h*c[1])/screenHeight,0,h/screenHeight,0,0,1,0,a[0],a[1],0,1].join(',')})`;
  const inView = () => visible && !document.hidden && !motion.matches;
  let visible = false;
  let current = null;
  let clip = -1;
  let changing = false;
  let retry = 0;
  let failures = new Set();

  // The layer shares the image's original 2720 × 1530 coordinate space.
  const sizeObserver = new ResizeObserver(([entry]) => {
    plane.style.setProperty('--wb-projection-scale', String(entry.contentRect.width / 2720));
  });
  sizeObserver.observe(plane);

  function prepare(video, index) {
    if (video.dataset.clip === String(index)) return;
    video.preload = 'auto';
    video.src = clips[index];
    video.dataset.clip = String(index);
    video.load();
  }

  function next(after) {
    for (let offset = 1; offset <= clips.length; offset += 1) {
      const index = (after + offset) % clips.length;
      if (!failures.has(index)) return index;
    }
    return -1;
  }

  async function playNext(index) {
    if (changing || !inView() || index < 0) return;
    const outgoing = current;
    const incoming = videos.find(video => video !== outgoing);
    changing = true;
    prepare(incoming, index);
    try {
      await incoming.play();
      if (!inView()) {
        incoming.pause();
        return;
      }
      clip = index;
      current = incoming;
      incoming.style.zIndex = '2';
      incoming.classList.add('wb-ad-visible');
      hero.dataset.adClip = String(index + 1);
      if (outgoing) {
        outgoing.style.zIndex = '1';
        // Keep the last frame underneath until the incoming image is opaque.
        await new Promise(resolve => window.setTimeout(resolve, 420));
        outgoing.pause();
        outgoing.classList.remove('wb-ad-visible');
        outgoing.style.zIndex = '';
      }
      const queued = next(clip);
      if (queued >= 0 && inView()) prepare(videos.find(video => video !== current), queued);
    } catch (error) {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
        failures.add(index);
        retry = window.setTimeout(() => playNext(next(index)), 300);
      }
    } finally {
      changing = false;
    }
  }

  for (const video of videos) {
    video.addEventListener('timeupdate', () => {
      if (video === current && Number.isFinite(video.duration) && video.duration - video.currentTime <= 0.36) {
        playNext(next(clip));
      }
    });
    video.addEventListener('ended', () => {
      if (video === current) playNext(next(clip));
    });
  }

  function sync() {
    if (!inView()) {
      window.clearTimeout(retry);
      videos.forEach(video => video.pause());
      if (motion.matches && current) current.classList.remove('wb-ad-visible');
      return;
    }
    if (changing) return;
    if (!current || current.ended) playNext(next(clip));
    else {
      current.classList.add('wb-ad-visible');
      current.play().catch(() => {});
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold:0.15 });
  intersection.observe(plane);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
})();

})();
