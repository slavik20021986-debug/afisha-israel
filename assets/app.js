/* Афиша — рендер страницы города. Данные: data/<city>.json */
(function () {
  var CITY = document.body.getAttribute('data-city');
  var CHIP = {'Театр':'#FDE2E2','Танец':'#FCE7F3','Концерт':'#DBEAFE','Классика':'#EDE9FE','Стендап':'#FFEDD5','Детям':'#FEF9C3','Фестиваль':'#FAE8FF','Выставка':'#CCFBF1','Лекция':'#DCFCE7','Бар / клуб':'#E7E5E4','Шоу':'#E0E7FF','Спорт':'#F1F5F9'};
  var SECTIONS = [['theatre','Театр',['Театр']],['classic','Классическая музыка',['Классика']],['concert','Концерты',['Концерт']],['show','Большие шоу',['Шоу']],['standup','Стендап',['Стендап']],['dance','Танец',['Танец']],['kids','Детям',['Детям']],['expo','Выставки и фестивали',['Выставка','Фестиваль']],['lecture','Лекции',['Лекция']],['bars','Бары с живой музыкой',['Бар / клуб']],['sport','Спорт',['Спорт']]];
  var TABS = [['week','Ближайшие 7 дней'],['month','Весь месяц'],['weekend','Выходные'],['hanukkah','Ханука'],['free','Бесплатно']];
  var TIPS = {
    'Mevalim':'Mevalim — агрегатор со скидками. Иногда он отправляет на сайт самой площадки: шаги там те же.',
    'Eventim':'На Eventim перед оплатой нужно войти или зарегистрироваться (הרשמה) — достаточно e-mail.',
    'Tickchak':'Tickchak сам билеты не продаёт: нажмите לאתר המכירה (на сайт продажи) и оформляйте там.',
    'театр Хан':'Ссылка ведёт сразу в кассу театра Хан на нужный спектакль и дату: выберите места на схеме зала (במה — сцена), затем тип билета и оплату.',
    'Yellow Submarine':'У Yellow Submarine есть английская версия страницы концерта; кнопка покупки открывает форму продажи билетов.',
    'OGO':'OGO — справочник событий: на странице есть кнопка «Купить билеты», она ведёт к продавцу.',
    'Иерусалимский театр':'У Иерусалимского театра есть английская версия сайта — переключите язык вверху страницы.',
    'JSO':'У сайта JSO есть русская версия: переключите язык на Ru в верхней части страницы.'
  };
  var PHOTO_BASE = "https://images.unsplash.com/photo-";
  var PHOTOS = {"Театр": ["1514306191717-452ec28c7814", "1503095396549-807759245b35", "1562329265-95a6d7a83440", "1615414047026-802692414b79", "1615414015111-8d98cb65677e", "1762786113000-fa587fd3d69c"], "Классика": ["1551696785-927d4ac2d35b", "1465847899084-d164df4dedc6", "1519683109079-d5f539e1542f", "1571299803548-831c31e293e7", "1770101516568-f6a11a26219c", "1763627516727-2ca3e324fa59"], "Концерт": ["1459749411175-04bf5292ceea", "1470229722913-7c0e2dbbafd3", "1565035010268-a3816f98589a", "1524368535928-5b5e00ddc76b", "1540039155733-5bb30b53aa14", "1506157786151-b8491531f063"], "Шоу": ["1729553199933-c897fea4f41f", "1520242739010-44e95bde329e", "1560193347-8fb0827c57f0", "1542732351-fa2c82b0c746", "1764643588158-79ac8406f87b"], "Стендап": ["1511671782779-c97d3d27a1d4", "1527261834078-9b37d35a4a32", "1516280440614-37939bbacd81", "1475721027785-f74eccf877e2", "1585347110520-7a8a5c77af09"], "Танец": ["1550026593-cb89847b168d", "1541904845547-0eaf866de232", "1524330685423-3e1966445abe", "1550026593-f369f98df0af", "1560088161-ca82e528afc9"], "Детям": ["1530103862676-de8c9debad1d", "1575252663512-b25714ec27f9", "1517981834318-5f56734fe518", "1525351159099-81893194469e", "1771363340736-e3cc8d30cb11"], "Фестиваль": ["1675219119611-40323b738563", "1701187260247-fef58f0ba2a7", "1772775133313-5fd645997db0", "1661872742514-e4def93ccab2", "1608044838338-dd458d127926"], "Выставка": ["1578855019520-af8101c056e2", "1735605917461-4c1b77a6616f", "1563293743-a9761195b52e", "1680226312080-c3f9beff02ca", "1569783721854-33a99b4c0bae"], "Лекция": ["1587825140708-dfaf72ae4b04", "1519452575417-564c1401ecc0", "1758270705087-76e81a5117bd", "1594122230689-45899d9e6f69"], "Бар / клуб": ["1511192336575-5a79af67a629", "1503853585905-d53f628e46ac", "1514320291840-2e0a9bf2a9ae", "1781447062707-4b1371d0e62f", "1543007630-9710e4a00a20"], "Спорт": ["1629217855633-79a6925d6c47", "1679391029864-d46f366a456b", "1706675780107-7c43cc487928"]};
  function photoFor(e) {
    var list = PHOTOS[e[5]]; if (!list) return '';
    var h = 0, k = e[3] + e[4]; for (var j = 0; j < k.length; j++) h = (h * 31 + k.charCodeAt(j)) >>> 0;
    return PHOTO_BASE + list[h % list.length] + '?w=800&q=70&auto=format&fit=crop';
  }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dayDiff(iso) { return Math.round((new Date(iso + 'T00:00:00') - today()) / 86400000); }
  var state = { tab: 'week', open: {} }, DATA = null, current = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function plural(n) { return (n % 10 === 1 && n % 100 !== 11) ? 'событие' : ((n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 'события' : 'событий'); }
  function where(u) { u = u || ''; if (u.indexOf('mevalim') >= 0) return 'Mevalim'; if (u.indexOf('eventim') >= 0) return 'Eventim'; if (u.indexOf('tickchak') >= 0) return 'Tickchak'; if (u.indexOf('khan.co.il') >= 0 || u.indexOf('khan.pres.global') >= 0) return 'театр Хан'; if (u.indexOf('yellowsubmarine') >= 0) return 'Yellow Submarine'; if (u.indexOf('ogo.co.il') >= 0) return 'OGO'; if (u.indexOf('jerusalem-theatre') >= 0) return 'Иерусалимский театр'; if (u.indexOf('jso.co.il') >= 0) return 'JSO'; return 'источник'; }
  function pageLang(u) { u = u || ''; if (/\/ru\//.test(u)) return 'ru'; if (/\/en\/|\/eng\/?|jso\.co\.il\/en/.test(u)) return 'en'; return 'he'; }
  function isGeneric(u) { u = u || ''; return /mevalim\.co\.il\/jerusalem\/?$|eventim\.co\.il\/city\/|khan\.co\.il\/shows-list|jerusalem-theatre\.co\.il\/eng\/?$|tickchak\.co\.il\/jeruslem|bac\.org\.il\/events/.test(u); }
  function isInfo(e) { return e[0] === 'run' || e[3].indexOf('дерби') >= 0 || e[6] === 'Бесплатно'; }
  function inTab(e, tab) {
    if (e[0] !== 'run' && dayDiff(e[0]) < 0) return false;
    if (tab === 'week') return e[0] === 'run' || dayDiff(e[0]) <= 6;
    if (tab === 'weekend') { if (e[0] === 'run') return false; var wd = new Date(e[0] + 'T12:00:00').getDay(); return wd === 5 || wd === 6; }
    if (tab === 'hanukkah') return (e[3] + ' ' + e[7]).indexOf('Ханук') >= 0 || e[3].indexOf('Winter') >= 0;
    if (tab === 'free') return e[6] === 'Бесплатно';
    return true;
  }
  function card(e, i) {
    var info = isInfo(e), sold = e[6] === 'Продано', w = where(e[10]);
    var cta = sold ? 'Проверить билеты' : (info ? 'Подробнее' : 'Билеты');
    var price = sold ? '<span class="sold">Билеты распроданы</span>' : '<span class="price">' + esc(e[6] || 'Цена на сайте') + '</span>';
    var btn = info ? '<a class="btn" href="' + esc(e[10]) + '" target="_blank" rel="noopener">' + cta + ' ↗</a>'
                   : '<button class="btn" type="button" data-guide="' + i + '">' + cta + '</button>';
    return '<article class="card"><div class="art">' + (window.SCENES[e[5]] || '') + (photoFor(e) ? '<img class="photo" loading="lazy" alt="" src="' + photoFor(e) + '" onerror="this.remove()">' : '') +
      '<span class="date">' + esc(e[1]) + '</span><span class="chip" style="background:' + (CHIP[e[5]] || '#eee') + '">' + esc(e[5]) + '</span></div>' +
      '<div class="body"><h3><button class="titlebtn" type="button" data-details="' + i + '">' + esc(e[3]) + '</button></h3><div class="venue">' + esc(e[4]) + ' · ' + esc(e[2]) + '</div>' +
      '<p class="desc">' + esc(e[7]) + '</p><div class="foot">' + price + btn + '</div>' +
      '<button class="detailsbtn" type="button" data-details="' + i + '">Подробнее о событии</button>' +
      (info ? '' : '<button class="buy4me" type="button" data-buy="' + i + '">Купим за вас на русском</button>') +
      '<span class="seller">' + (info ? 'Источник: ' + esc(e[8]) : 'Продажа: ' + esc(w)) + '</span></div></article>';
  }
  function render() {
    var E = DATA.events;
    var list = E.map(function (e, i) { return [e, i]; }).filter(function (p) { return inTab(p[0], state.tab); }).sort(function (a, b) { var x = a[0][0] === 'run' ? '9' : a[0][0] + a[0][2], y = b[0][0] === 'run' ? '9' : b[0][0] + b[0][2]; return x < y ? -1 : x > y ? 1 : 0; });
    var html = '';
    if (state.tab === 'week' || state.tab === 'month') {
      var seen = {}, feat = list.filter(function (p) { if (p[0][11] !== 1 || seen[p[0][3]]) return false; seen[p[0][3]] = 1; return true; });
      if (feat.length) html += '<section class="block" id="top"><div class="bh"><div><h2>Выбор недели</h2><small>Самое заметное в городе на этой неделе</small></div></div><div class="grid">' + feat.map(function (p) { return card(p[0], p[1]); }).join('') + '</div></section>';
    }
    SECTIONS.forEach(function (s) {
      var items = list.filter(function (p) { return s[2].indexOf(p[0][5]) >= 0; });
      if (!items.length) return;
      var open = !!state.open[s[0]], shown = open ? items : items.slice(0, 4);
      html += '<section class="block" id="' + s[0] + '"><div class="bh"><div><h2>' + s[1] + '</h2><small>' + items.length + ' ' + plural(items.length) + '</small></div>' +
        (items.length > 4 ? '<button class="more" type="button" data-more="' + s[0] + '">' + (open ? 'Свернуть' : 'Показать все (' + items.length + ')') + '</button>' : '') +
        '</div><div class="grid">' + shown.map(function (p) { return card(p[0], p[1]); }).join('') + '</div></section>';
    });
    document.getElementById('sections').innerHTML = html || '<p>В этой подборке пока нет событий.</p>';
    document.getElementById('count').textContent = list.length + ' ' + plural(list.length);
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === state.tab); });
  }
  function mapUrl(e) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e[13] || (e[4] + ', Иерусалим')); }
  function openDetails(i) {
    var e = DATA.events[i]; current = i;
    var info = isInfo(e), sold = e[6] === 'Продано';
    var long = (e[12] || e[7] || '').split(/\n+/).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var ph = photoFor(e);
    var html = '<div class="dimg">' + (window.SCENES[e[5]] || '') + (ph ? '<img class="photo" alt="" src="' + ph.replace('w=800', 'w=1200') + '" onerror="this.remove()">' : '') +
      '<span class="chip" style="background:' + (CHIP[e[5]] || '#eee') + '">' + esc(e[5]) + '</span></div>' +
      '<div class="dbody"><h2 id="d-title">' + esc(e[3]) + '</h2>' +
      '<dl class="facts"><div><dt>Когда</dt><dd>' + esc(e[1]) + ' · ' + esc(e[2]) + '</dd></div>' +
      '<div><dt>Где</dt><dd>' + esc(e[4]) + ' · <a href="' + mapUrl(e) + '" target="_blank" rel="noopener">на карте ↗</a></dd></div>' +
      '<div><dt>Цена</dt><dd>' + (sold ? 'Билеты распроданы' : esc(e[6] || 'Уточняйте на сайте продавца')) + '</dd></div></dl>' +
      '<div class="long">' + long + '</div>' +
      (e[9] === 1 && !e[12] ? '<p class="thin">Подробного описания в открытых источниках пока нет.</p>' : '') +
      '<div class="dact">' + (info ? '<a class="btn" href="' + esc(e[10]) + '" target="_blank" rel="noopener">Подробнее на сайте ↗</a>'
        : '<button class="btn" type="button" data-guide="' + i + '">' + (sold ? 'Проверить билеты' : 'Купить билеты') + '</button><button class="buy4me" type="button" data-buy="' + i + '">Купим за вас на русском</button>') + '</div>' +
      '<p class="note">Источники: ' + esc(e[8]) + '. Описание составлено по открытым источникам; перед покупкой сверяйте дату и время у продавца.</p></div>';
    document.getElementById('d-content').innerHTML = html;
    document.getElementById('details').hidden = false;
  }
  function openGuide(i) {
    document.getElementById('details').hidden = true;
    var e = DATA.events[i]; current = i; var w = where(e[10]);
    document.getElementById('g-title').textContent = e[3];
    document.getElementById('g-when').textContent = e[1] + ' · ' + e[2] + ' · ' + e[4];
    document.getElementById('g-where').textContent = w;
    var gen = isGeneric(e[10]);
    var tipText = (gen ? 'Внимание: прямой ссылки на это событие пока нет — откроется общая афиша продавца. Найдите там «' + e[3] + '» на ' + e[1] + (e[2] ? ' в ' + e[2] : '') + '. ' : '') + ({ru:'Страница продавца откроется на русском языке. ', en:'Страница продавца откроется на английском языке. ', he:'У этого продавца страница только на иврите — ниже подсказки, а можно поручить покупку нам. '}[pageLang(e[10])]) + (TIPS[w] || '');
    var tip = document.getElementById('g-tip'); tip.textContent = tipText; tip.hidden = !tipText;
    document.getElementById('g-go').textContent = gen ? 'Открыть афишу продавца ↗' : 'Перейти на страницу покупки ↗';
    document.getElementById('g-go').href = e[10];
    document.getElementById('guide').hidden = false;
  }
  function openBuy(i) {
    var e = DATA.events[i]; current = i;
    document.getElementById('b-title').textContent = e[3];
    document.getElementById('b-when').textContent = e[1] + ' · ' + e[2] + ' · ' + e[4];
    document.getElementById('b-form').hidden = false; document.getElementById('b-done').hidden = true;
    document.getElementById('guide').hidden = true; document.getElementById('details').hidden = true; document.getElementById('buy').hidden = false;
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-tab],[data-more],[data-details],[data-guide],[data-buy],[data-close],#g-buy,#b-send');
    if (!t) { if (ev.target.classList && ev.target.classList.contains('overlay')) ev.target.hidden = true; return; }
    if (t.hasAttribute('data-tab')) { state.tab = t.getAttribute('data-tab'); render(); }
    else if (t.hasAttribute('data-more')) { var k = t.getAttribute('data-more'); state.open[k] = !state.open[k]; render(); }
    else if (t.hasAttribute('data-details')) openDetails(+t.getAttribute('data-details'));
    else if (t.hasAttribute('data-guide')) openGuide(+t.getAttribute('data-guide'));
    else if (t.hasAttribute('data-buy')) openBuy(+t.getAttribute('data-buy'));
    else if (t.id === 'g-buy') openBuy(current);
    else if (t.id === 'b-send') { var ev2 = DATA.events[current], v = function (id) { var x = document.getElementById(id); return x ? x.value.trim() : ''; }; var msg = 'Здравствуйте! Прошу купить билеты.\nСобытие: ' + ev2[3] + '\nКогда: ' + ev2[1] + ' ' + ev2[2] + '\nГде: ' + ev2[4] + '\nБилетов: ' + v('b-qty') + (v('b-notes') ? '\nПожелания: ' + v('b-notes') : '') + (v('b-name') ? '\nИмя: ' + v('b-name') : '') + (v('b-phone') ? '\nТелефон: ' + v('b-phone') : '') + '\nСтраница продавца: ' + ev2[10]; window.open('https://wa.me/972526236134?text=' + encodeURIComponent(msg), '_blank', 'noopener'); document.getElementById('b-form').hidden = true; document.getElementById('b-done').hidden = false; }
    else if (t.hasAttribute('data-close')) { ['guide','buy','details'].forEach(function (id) { document.getElementById(id).hidden = true; }); }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { ['guide','buy','details'].forEach(function (id) { document.getElementById(id).hidden = true; }); } });

  fetch('../data/' + CITY + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    document.getElementById('range').textContent = d.range;
    document.getElementById('updated').textContent = d.updated;
    document.getElementById('tabs').innerHTML = TABS.map(function (t) { return '<button class="tab" role="tab" type="button" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '<span class="count" id="count"></span>';
    render();
  }).catch(function () { document.getElementById('sections').innerHTML = '<p>Не удалось загрузить афишу. Обновите страницу.</p>'; });
})();
