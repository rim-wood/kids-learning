(function () {
  'use strict';
  var L = window.Learn;
  var F = window.Fun;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var weekId = q.week || '2027-01-w1';
  var backClass = q.class || '2027-01-w1-l3';
  var path = 'subjects/english/' + weekId.slice(0, 4) + '/' + weekId.slice(5) + '.json';

  var SPEAKER = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
  if (F) F.init();
  var back = document.getElementById('book-back');
  back.href = 'class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(backClass);

  fetch(path).then(function (res) {
    if (!res.ok) throw new Error('找不到这本绘本');
    return res.json();
  }).then(function (week) {
    var book = week.book;
    if (!book || !book.pages || !book.pages.length) throw new Error('本周暂无绘本');
    render(book, week);
  }).catch(function (err) {
    document.getElementById('book-content').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });

  function render(book, week) {
    document.title = book.title + ' · 小小学习营';
    document.getElementById('book-top-title').textContent = book.title;
    var pages = book.pages;
    var box = document.getElementById('book-content');
    var i = 0;

    function show() {
      if (i < 0) {
        box.innerHTML = coverMarkup(book) +
          '<div class="book-nav"><button class="book-btn" id="book-start">开始读</button></div>';
        document.getElementById('book-start').addEventListener('click', function () {
          if (F) F.play('flip');
          i = 0; show();
        });
        return;
      }
      if (i >= pages.length) {
        box.innerHTML = '<div class="book-end">' +
          '<h2>读完啦！真棒！</h2><p>再读一遍，或者去读免费正版绘本</p>' +
          '<div class="book-nav"><button class="book-btn" id="book-again">再读一遍</button>' +
          '<a class="book-btn ghost" href="' + back.href + '">返回课堂</a></div>' +
          (window.Resources ? window.Resources.renderBooks() : '') + '</div>';
        if (F) { F.play('cheer'); F.confetti(36); }
        document.getElementById('book-again').addEventListener('click', function () {
          i = 0; show();
        });
        return;
      }
      var p = pages[i];
      var full = (p.ask ? p.ask + ' ' : '') + p.en;
      box.innerHTML =
        '<div class="book-page">' +
        '  <div class="book-page-num">' + (i + 1) + ' / ' + pages.length + '</div>' +
        '  <button class="book-pic" data-speak="' + esc(full) + '" aria-label="朗读这一页">' +
        picOrEmoji(p.img, p.word, '') +
        '  </button>' +
        '  <div class="book-sentence">' +
        '    <button class="book-speak" data-speak="' + esc(full) + '">' + SPEAKER + ' 读整页</button>' +
        '    <button class="book-word" data-speak="' + esc(p.word) + '">' + esc(p.word) + '</button>' +
        (p.ask ? '    <div class="book-ask">' + esc(p.ask) + '</div>' : '') +
        '    <div class="book-en">' + esc(p.en) + '</div>' +
        '    <div class="book-zh">' + esc(p.zh) + '</div>' +
        '  </div>' +
        '</div>' +
        '<div class="book-nav">' +
        '  <button class="book-btn ghost" id="book-prev">上一页</button>' +
        '  <button class="book-btn" id="book-next">' + (i === pages.length - 1 ? '读完啦' : '下一页') + '</button>' +
        '</div>';
      document.getElementById('book-prev').addEventListener('click', function () {
        if (F) F.play('flip');
        i--; show();
      });
      document.getElementById('book-next').addEventListener('click', function () {
        if (F) F.play('flip');
        i++; show();
      });
    }

    box.addEventListener('click', function (e) {
      var el = e.target.closest('[data-speak]');
      if (!el) return;
      if (F) F.play('tap');
      L.speak(el.getAttribute('data-speak'), 0.8, function () { el.classList.add('speaking'); },
        function () { el.classList.remove('speaking'); });
    });

    i = -1;
    show();
  }

  function picOrEmoji(img, word, cls) {
    if (img) return '<img class="' + cls + '" src="assets/images/' + esc(img) + '" alt="">';
    return '<span class="' + cls + '">' + (F ? F.emojiFor(word) : '•') + '</span>';
  }

  function coverMarkup(book) {
    return '<div class="book-cover">' +
      '<div class="book-cover-img">' + picOrEmoji(book.cover, book.title, '') + '</div>' +
      '<h1>' + esc(book.title) + '</h1>' +
      '<div class="book-cover-zh">' + esc(book.zh) + '</div>' +
      '<p>' + esc(book.intro || '') + '</p>' +
      (book.note ? '<div class="book-note">' + esc(book.note) + '</div>' : '') +
      '</div>';
  }
})();
