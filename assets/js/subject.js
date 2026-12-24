(function () {
  'use strict';
  var L = window.Learn;
  var U = window.UI;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var sid = q.subject || 'english';

  document.getElementById('header').innerHTML = U.renderHeader(sid);
  document.getElementById('footer').innerHTML = U.renderFooter();
  document.getElementById('search-icon').innerHTML = U.icons.search;
  if (window.Fun) window.Fun.init();

  var meta = L.getSubjectMeta(sid);
  if (!meta || meta.planned) {
    document.getElementById('subject-title').textContent = '该学科暂未开放';
    document.getElementById('lesson-grid').innerHTML = '<div class="empty">素材正在准备中，先去英语模块看看吧。</div>';
    return;
  }

  L.loadSubject(sid).then(function (data) {
    document.title = meta.name + '课程 · ' + L.config.title;
    document.getElementById('crumb-name').textContent = meta.name;
    document.getElementById('subject-title').textContent = meta.name + ' · ' + meta.en;
    document.getElementById('subject-desc').textContent = data.description || meta.desc;

    var activeCat = 'all';
    var activeYear = null;
    var years = L.getYears(sid);
    var keyword = '';

    function renderYears() {
      var box = document.getElementById('year-chips');
      if (!years.length) { box.innerHTML = ''; return; }
      var list = [{ year: null, name: '全部年份' }].concat(years.map(function (y) {
        return { year: y, name: y + ' 年' };
      }));
      box.innerHTML = list.map(function (y) {
        return '<button class="chip' + (activeYear === y.year ? ' active' : '') + '" data-year="' +
          (y.year == null ? '' : y.year) + '">' + esc(y.name) + '</button>';
      }).join('');
    }

    function renderChips() {
      var cats = [{ id: 'all', name: '全部' }].concat(data.categories || []);
      document.getElementById('category-chips').innerHTML = cats.map(function (c) {
        return '<button class="chip' + (activeCat === c.id ? ' active' : '') + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
      }).join('');
    }

    function renderLessons() {
      var list = (data.lessons || []).filter(function (lesson) {
        if (activeYear != null && lesson.year !== activeYear) return false;
        if (activeCat !== 'all' && lesson.category !== activeCat) return false;
        if (!keyword) return true;
        var hay = [lesson.title, lesson.enTitle, lesson.summary].concat(
          (lesson.vocab || []).map(function (v) { return v.word + ' ' + v.zh; }),
          (lesson.sentences || []).map(function (s) { return s.en + ' ' + s.zh; })
        ).join(' ').toLowerCase();
        return hay.indexOf(keyword) !== -1;
      });
      document.getElementById('result-count').textContent = list.length + ' 个教学周';
      document.getElementById('lesson-grid').innerHTML = list.length
        ? list.map(function (l) { return U.lessonCard(sid, l); }).join('')
        : '<div class="empty" style="grid-column:1/-1">没有找到匹配的课程，换个关键词试试。</div>';
    }

    document.getElementById('year-chips').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      var y = btn.getAttribute('data-year');
      activeYear = y ? Number(y) : null;
      renderYears();
      renderLessons();
    });

    document.getElementById('category-chips').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      renderChips();
      renderLessons();
    });

    document.getElementById('search').addEventListener('input', function (e) {
      keyword = e.target.value.trim().toLowerCase();
      renderLessons();
    });

    renderYears();
    renderChips();
    renderLessons();
  }).catch(function (err) {
    document.getElementById('lesson-grid').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });
})();
