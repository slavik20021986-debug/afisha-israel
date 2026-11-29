/* Афиша — рендер страницы города. Данные: data/<city>.json */
(function () {
  var CITY = document.body.getAttribute('data-city');
  var CHIP = {'Театр':'#FDE2E2','Танец':'#FCE7F3','Концерт':'#DBEAFE','Классика':'#EDE9FE','Стендап':'#FFEDD5','Детям':'#FEF9C3','Фестиваль':'#FAE8FF','Выставка':'#CCFBF1','Лекция':'#DCFCE7','Бар / клуб':'#E7E5E4','Шоу':'#E0E7FF','Спорт':'#F1F5F9'};
  var SECTIONS = [['theatre','Театр',['Театр']],['classic','Классическая музыка',['Классика']],['concert','Концерты',['Концерт']],['show','Большие шоу',['Шоу']],['standup','Стендап',['Стендап']],['dance','Танец',['Танец']],['kids','Детям',['Детям']],['expo','Выставки и фестивали',['Выставка','Фестиваль']],['lecture','Лекции',['Лекция']],['bars','Бары с живой музыкой',['Бар / клуб']],['sport','Спорт',['Спорт']]];
  var TABS = [['week','Вся неделя'],['weekend','Выходные'],['hanukkah','Ханука'],['free','Бесплатно']];
  var TIPS = {
    'Mevalim':'Mevalim — агрегатор со скидками. Иногда он отправляет на сайт самой площадки: шаги там те же.',
    'Eventim':'На Eventim перед оплатой нужно войти или зарегистрироваться (הרשמה) — достаточно e-mail.',
    'Tickchak':'Tickchak сам билеты не продаёт: нажмите לאתר המכירה (на сайт продажи) и оформляйте там.',
    'театр Хан':'У театра Хан своя касса на сайте: выберите спектакль в репертуаре и дату.',
    'Иерусалимский театр':'У Иерусалимского театра есть английская версия сайта — переключите язык вверху страницы.',
    'JSO':'У сайта JSO есть русская версия: переключите язык на Ru в верхней части страницы.'
  };
  var state = { tab: 'week', open: {} }, DATA = null, current = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function plural(n) { return (n % 10 === 1 && n % 100 !== 11) ? 'событие' : ((n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? 'события' : 'событий'); }
  function where(u) { u = u || ''; if (u.indexOf('mevalim') >= 0) return 'Mevalim'; if (u.indexOf('eventim') >= 0) return 'Eventim'; if (u.indexOf('tickchak') >= 0) return 'Tickchak'; if (u.indexOf('khan.co.il') >= 0) return 'театр Хан'; if (u.indexOf('jerusalem-theatre') >= 0) return 'Иерусалимский театр'; if (u.indexOf('jso.co.il') >= 0) return 'JSO'; return 'источник'; }
  function isInfo(e) { return e[0] === 'run' || e[3].indexOf('дерби') >= 0 || e[6] === 'Бесплатно'; }
  function inTab(e, tab) {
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
    return '<article class="card"><div class="art">' + (window.SCENES[e[5]] || '') +
      '<span class="date">' + esc(e[1]) + '</span><span class="chip" style="background:' + (CHIP[e[5]] || '#eee') + '">' + esc(e[5]) + '</span></div>' +
      '<div class="body"><h3>' + esc(e[3]) + '</h3><div class="venue">' + esc(e[4]) + ' · ' + esc(e[2]) + '</div>' +
      '<p class="desc">' + esc(e[7]) + '</p><div class="foot">' + price + btn + '</div>' +
      (info ? '' : '<button class="buy4me" type="button" data-buy="' + i + '">Купим за вас на русском</button>') +
      '<span class="seller">' + (info ? 'Источник: ' + esc(e[8]) : 'Продажа: ' + esc(w)) + '</span></div></article>';
  }
  function render() {
    var E = DATA.events;
    var list = E.map(function (e, i) { return [e, i]; }).filter(function (p) { return inTab(p[0], state.tab); });
    var html = '';
    if (state.tab === 'week') {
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
  function openGuide(i) {
    var e = DATA.events[i]; current = i; var w = where(e[10]);
    document.getElementById('g-title').textContent = e[3];
    document.getElementById('g-when').textContent = e[1] + ' · ' + e[2] + ' · ' + e[4];
    document.getElementById('g-where').textContent = w;
    var tip = document.getElementById('g-tip'); tip.textContent = TIPS[w] || ''; tip.hidden = !TIPS[w];
    document.getElementById('g-go').href = e[10];
    document.getElementById('guide').hidden = false;
  }
  function openBuy(i) {
    var e = DATA.events[i]; current = i;
    document.getElementById('b-title').textContent = e[3];
    document.getElementById('b-when').textContent = e[1] + ' · ' + e[2] + ' · ' + e[4];
    document.getElementById('b-form').hidden = false; document.getElementById('b-done').hidden = true;
    document.getElementById('guide').hidden = true; document.getElementById('buy').hidden = false;
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-tab],[data-more],[data-guide],[data-buy],[data-close],#g-buy,#b-send');
    if (!t) { if (ev.target.classList && ev.target.classList.contains('overlay')) ev.target.hidden = true; return; }
    if (t.hasAttribute('data-tab')) { state.tab = t.getAttribute('data-tab'); render(); }
    else if (t.hasAttribute('data-more')) { var k = t.getAttribute('data-more'); state.open[k] = !state.open[k]; render(); }
    else if (t.hasAttribute('data-guide')) openGuide(+t.getAttribute('data-guide'));
    else if (t.hasAttribute('data-buy')) openBuy(+t.getAttribute('data-buy'));
    else if (t.id === 'g-buy') openBuy(current);
    else if (t.id === 'b-send') { document.getElementById('b-form').hidden = true; document.getElementById('b-done').hidden = false; }
    else if (t.hasAttribute('data-close')) { document.getElementById('guide').hidden = true; document.getElementById('buy').hidden = true; }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { document.getElementById('guide').hidden = true; document.getElementById('buy').hidden = true; } });

  fetch('../data/' + CITY + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    document.getElementById('range').textContent = d.range;
    document.getElementById('updated').textContent = d.updated;
    document.getElementById('tabs').innerHTML = TABS.map(function (t) { return '<button class="tab" role="tab" type="button" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '<span class="count" id="count"></span>';
    render();
  }).catch(function () { document.getElementById('sections').innerHTML = '<p>Не удалось загрузить афишу. Обновите страницу.</p>'; });
})();
