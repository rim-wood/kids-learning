(function () {
  'use strict';

  var L = window.Learn;
  var esc = L.escapeHtml;

  var ICONS = {
    speaker: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.5" y2="16.5"></line></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>'
  };

  function renderHeader(active) {
    var cfg = L.config;
    var links = [
      { href: 'index.html', label: '首页', key: 'home' },
      { href: 'subject.html?subject=english', label: '英语', key: 'english' },
      { href: 'index.html#guide', label: '家长指南', key: 'guide' }
    ];
    var nav = links.map(function (n) {
      return '<a href="' + n.href + '"' + (active === n.key ? ' class="active"' : '') + '>' + n.label + '</a>';
    }).join('');
    var star = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10l-5 3.5 1.8 6L12 16l-4.8 3.5L9 13.5 4 10l6.1-1.2z"/></svg>';
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" href="index.html"><span class="brand-mark">' + star + '</span>' +
      '<span>' + esc(cfg.title) + '</span></a>' +
      '<nav class="nav">' + nav + (window.Fun ? window.Fun.soundToggle() : '') + '</nav></div></header>';
  }

  function renderFooter() {
    return '<footer class="site-footer"><div class="container footer-inner">' +
      '<span>' + esc(L.config.title) + ' · ' + esc(L.config.subtitle) + '</span>' +
      '<span>内容持续更新 · 学习进度保存在本机浏览器</span>' +
      '</div></footer>';
  }

  function lessonCard(subjectId, lesson) {
    var cat = L.getCategory(subjectId, lesson.category) || { name: lesson.category || '综合', color: '#888' };
    var emoji = window.Fun ? window.Fun.monthEmoji(lesson.category) : '⭐';
    var isWeek = !!lesson.isWeek;
    var done;
    var href;
    var badge;
    if (isWeek) {
      var n = lesson.classCount || 4;
      var finished = 0;
      for (var i = 1; i <= n; i++) {
        if (L.isDone(subjectId, lesson.id + '-l' + i)) finished++;
      }
      done = finished === n;
      href = 'class.html?week=' + encodeURIComponent(lesson.id) + '&class=' + encodeURIComponent(lesson.id + '-l1');
      badge = finished > 0
        ? '<span class="tag tag-done">' + ICONS.check + ' ' + finished + '/' + n + ' 节</span>'
        : '<span class="tag">' + n + ' 节课</span>';
    } else {
      done = L.isDone(subjectId, lesson.id);
      href = 'lesson.html?subject=' + encodeURIComponent(subjectId) + '&lesson=' + encodeURIComponent(lesson.id);
      badge = done ? '<span class="tag tag-done">' + ICONS.check + ' 已学完</span>'
        : '<span class="tag">' + esc(lesson.level || '入门') + '</span>';
    }
    var count = (lesson.vocab || []).length;
    var foot = isWeek
      ? '<span>' + ICONS.book + ' ' + (lesson.classCount || 4) + ' 节课 · 每节 20 分钟</span>'
      : '<span>' + ICONS.book + ' ' + count + ' 个词句</span>' +
        (lesson.minutes ? '<span>' + ICONS.clock + ' ' + lesson.minutes + ' 分钟</span>' : '');
    return '<a class="lesson-card" href="' + href + '">' +
      '<span class="lesson-emoji" aria-hidden="true">' + emoji + '</span>' +
      '<div class="lesson-top">' +
      '<span class="tag" style="background:' + esc(cat.color) + '1f;color:' + esc(cat.color) + '"><span class="lesson-badge">' + emoji + '</span>' + esc(cat.name) + '</span>' +
      badge +
      '</div>' +
      '<h3 class="lesson-title">' + esc(lesson.title) + '</h3>' +
      (lesson.enTitle ? '<div class="lesson-en">' + esc(lesson.enTitle) + '</div>' : '') +
      '<p class="lesson-summary">' + esc(lesson.summary || '') + '</p>' +
      '<div class="lesson-foot">' + foot +
      (lesson.age ? '<span>' + esc(lesson.age) + '</span>' : '') +
      (lesson.year ? '<span>' + esc(lesson.year) + ' 年</span>' : '') +
      '</div></a>';
  }

  window.UI = {
    icons: ICONS,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    lessonCard: lessonCard
  };
})();
