// Поиск по русскому сайту: обслуживает поле поиска темы Material (её собственный worker в зеркале отсутствует).
// Индекс — window.__SEARCH_INDEX из search_index.js: [{u: путь, t: заголовок, h: [[id, подзаголовок]], x: текст}].
(function () {
  var idx = window.__SEARCH_INDEX || [];
  var input = document.querySelector('.md-search__input');
  var list = document.querySelector('.md-search-result__list');
  var meta = document.querySelector('.md-search-result__meta');
  if (!input || !list || !meta) return;
  // база сайта — относительно этой страницы (тот же расчёт, что у тега <script>)
  var me = document.querySelector('script[src$="search/search.js"]');
  var base = me ? me.getAttribute('src').replace(/search\/search\.js$/, '') : '';

  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // слово запроса ищется как начало слова в тексте (окончания русских слов при этом не мешают):
  // всё, кроме букв и цифр, заменяется пробелами, а к слову запроса спереди добавляется пробел
  var words = function (s) { return ' ' + norm(s).replace(/[^0-9a-zа-я]+/g, ' ') + ' '; };
  var docs = idx.map(function (d) { return { d: d, t: words(d.t), x: words(d.x), h: d.h.map(function (h) { return words(h[1]); }) }; });
  var NOT_LETTER = '(^|[^0-9A-Za-zА-Яа-яЁё])';

  function snippet(text, terms) {
    var pos = -1;
    for (var i = 0; i < terms.length && pos < 0; i++) {
      var m = new RegExp(NOT_LETTER + terms[i], 'i').exec(text.replace(/ё/gi, 'е'));
      if (m) pos = m.index;
    }
    var start = Math.max(0, pos - 60), s = text.slice(start, start + 220);
    var out = esc(s);
    terms.forEach(function (t) {
      var re = t.replace(/е/g, '[её]');
      out = out.replace(new RegExp(NOT_LETTER + '(' + re + ')', 'gi'), '$1<mark>$2</mark>');
    });
    return (start > 0 ? '… ' : '') + out + ' …';
  }

  function run() {
    var q = norm(input.value.trim());
    if (q.length < 2) { list.innerHTML = ''; meta.textContent = 'Начните вводить запрос'; return; }
    var terms = q.replace(/[^0-9a-zа-я]+/g, ' ').split(' ').filter(Boolean);
    var keys = terms.map(function (t) { return ' ' + t; });
    var hits = [];
    docs.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < keys.length; i++) {
        var t = keys[i], s = 0;
        if (e.t.indexOf(t) >= 0) s += 10;
        e.h.forEach(function (h) { if (h.indexOf(t) >= 0) s += 3; });
        if (e.x.indexOf(t) >= 0) s += 1;
        if (!s) return; // все слова запроса должны встречаться
        score += s;
      }
      hits.push({ e: e, s: score });
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    meta.textContent = hits.length ? 'Найдено документов: ' + hits.length : 'Ничего не найдено';
    list.innerHTML = hits.slice(0, 50).map(function (h) {
      var d = h.e.d, sec = '';
      for (var i = 0; i < d.h.length && !sec; i++) {
        var hn = words(d.h[i][1]);
        if (keys.some(function (t) { return hn.indexOf(t) >= 0; })) sec = '#' + d.h[i][0];
      }
      return '<li class="md-search-result__item"><a href="' + esc(base + d.u + sec) + '" class="md-search-result__link" tabindex="-1">' +
        '<article class="md-search-result__article md-typeset"><h1>' + esc(d.t) + '</h1><p>' + snippet(d.x, terms) + '</p></article></a></li>';
    }).join('');
  }
  input.addEventListener('input', run);
  input.addEventListener('focus', run);
  input.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { var a = list.querySelector('a'); if (a) { ev.preventDefault(); location.href = a.href; } }
  });
})();
