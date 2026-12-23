(function () {
  'use strict';
  var L = window.Learn;
  var F = window.Fun;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var weekId = q.week || '2027-01-w1';
  var classId = q.class || '';
  var path = 'subjects/english/' + weekId.slice(0, 4) + '/' + weekId.slice(5) + '.json';

  if (F) F.init();

  fetch(path).then(function (res) {
    if (!res.ok) throw new Error('找不到这周的课堂');
    return res.json();
  }).then(function (week) {
    var classes = week.classes || [];
    var idx = 0;
    if (classId) {
      var found = classes.findIndex(function (c) { return c.id === classId || c.no === Number(classId); });
      if (found >= 0) idx = found;
    }
    var lesson = classes[idx];
    if (!lesson) throw new Error('暂无内容');
    render(week, classes, idx, lesson);
  }).catch(function (err) {
    document.getElementById('kid-content').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });

  function shuffle(arr) {
    return arr.slice().sort(function () { return Math.random() - 0.5; });
  }

  function render(week, classes, idx, lesson) {
    document.title = lesson.title + ' · 一起玩';
    var back = document.getElementById('kid-back');
    if (back) back.href = 'class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(lesson.id);

    document.getElementById('kid-dots').innerHTML = classes.map(function (c, i) {
      var href = 'kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(c.id);
      return '<a class="kid-dot' + (i === idx ? ' active' : '') + '" href="' + href + '" title="' +
        esc(c.typeName) + '">' + c.typeIcon + '</a>';
    }).join('');

    var vocab = lesson.vocab || [];
    var cards = vocab.map(function (v) {
      var pic = v.img
        ? '<img class="kid-card-img" src="assets/images/' + esc(v.img) + '" alt="' + esc(v.word) + '">'
        : '<span class="kid-card-emoji">' + (F ? F.emojiFor(v.word) : '✨') + '</span>';
      return '<div class="kid-card" data-word="' + esc(v.word) + '" data-speak="' + esc(v.word) + '">' +
        '<button class="kid-card-btn" aria-label="朗读 ' + esc(v.word) + '">' + pic + '</button>' +
        '<div class="kid-card-word">' + esc(v.word) + '</div>' +
        '<div class="kid-card-zh">' + esc(v.zh) + '</div>' +
        '</div>';
    }).join('');

    var sentences = (lesson.sentences || []).map(function (s) {
      return '<button class="kid-say" data-speak="' + esc(s.en) + '">' +
        '<span class="kid-say-ico">🔊</span><span>' + esc(s.en) + '</span></button>';
    }).join('');

    var song = lesson.song && window.Songs ? window.Songs.render(lesson.song) : '';
    var storyClass = classes.filter(function (c) { return c.type === 'story'; })[0] || classes[0];
    var bookBtn = week.book
      ? '<section class="kid-block"><h2>📖 一起读绘本</h2>' +
        '<a class="kid-next" href="book.html?week=' + encodeURIComponent(weekId) +
        '&class=' + encodeURIComponent(storyClass.id) + '">打开《' + esc(week.book.title) + '》 →</a></section>'
      : '';
    var next = classes[idx + 1];
    var nextBtn = next
      ? '<a class="kid-next" href="kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(next.id) + '">' +
        next.typeIcon + ' 下一节 →</a>'
      : '<a class="kid-next" href="subject.html?subject=english">🎉 本周学完啦</a>';

    var html =
      '<div class="kid-hero">' +
      '<div class="kid-mascot">' + (F ? F.mascot('happy') : '') + '</div>' +
      '<div><div class="kid-kicker">' + lesson.typeIcon + ' ' + esc(lesson.typeName) + ' · 第 ' + lesson.no + ' 节</div>' +
      '<h1>' + esc(lesson.title) + '</h1></div></div>' +

      '<section class="kid-block"><h2>👆 点一点，听发音</h2>' +
      '<div class="kid-cards">' + cards + '</div></section>' +

      (sentences ? '<section class="kid-block"><h2>🗣️ 跟着说</h2>' +
        '<div class="kid-says">' + sentences + '</div></section>' : '') +

      '<section class="kid-block"><h2>🎮 听声音，找图片</h2>' +
      '<div class="kid-game" id="kid-game"></div></section>' +

      (song ? '<section class="kid-block"><h2>🎵 唱儿歌</h2>' + song + '</section>' : '') +
      bookBtn +

      '<div class="kid-finish">' + nextBtn + '</div>';

    var box = document.getElementById('kid-content');
    box.innerHTML = html;
    bind(box, vocab, lesson, week);
  }

  function bind(box, vocab, lesson, week) {
    var speakWord = null;
    box.addEventListener('click', function (e) {
      var el = e.target.closest('[data-speak]');
      if (!el) return;
      if (F) F.play('tap');
      var word = el.getAttribute('data-speak');
      L.speak(word, 0.8, function () { el.classList.add('speaking'); },
        function () { el.classList.remove('speaking'); });
    });

    var game = document.getElementById('kid-game');
    if (!game || vocab.length < 2) return;
    var round = 0, total = Math.min(5, vocab.length), pool = shuffle(vocab).slice(0, total);

    function renderRound() {
      if (round >= pool.length) {
        game.innerHTML = '<div class="kid-game-done">🎉 太棒了！' +
          '<button class="kid-again">再玩一次</button></div>';
        if (F) { F.play('cheer'); F.confetti(40); }
        game.querySelector('.kid-again').addEventListener('click', function () {
          round = 0; pool = shuffle(vocab).slice(0, total); renderRound();
        });
        return;
      }
      var target = pool[round];
      var opts = shuffle(vocab.slice(0, 6)).slice(0, 3);
      if (opts.indexOf(target) < 0) opts[0] = target;
      opts = shuffle(opts);
      game.innerHTML = '<div class="kid-game-ask"><button class="kid-game-play" id="kid-game-play">🔊 听一听</button>' +
        '<span>点哪一个？</span></div>' +
        '<div class="kid-game-opts">' + opts.map(function (o) {
          var pic = o.img
            ? '<img src="assets/images/' + esc(o.img) + '" alt="">'
            : '<span>' + (F ? F.emojiFor(o.word) : '✨') + '</span>';
          return '<button class="kid-game-opt" data-pick="' + esc(o.word) + '">' + pic +
            '<small>' + esc(o.word) + '</small></button>';
        }).join('') + '</div>';
      var playBtn = document.getElementById('kid-game-play');
      playBtn.addEventListener('click', function () {
        if (F) F.play('tap');
        L.speak(target.word, 0.78);
      });
      game.querySelectorAll('.kid-game-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('data-pick') === target.word) {
            b.classList.add('correct');
            if (F) { F.play('correct'); F.confetti(12); }
            L.speak(target.word, 0.8);
            round++;
            setTimeout(renderRound, 900);
          } else {
            b.classList.add('wrong');
            if (F) F.play('wrong');
            setTimeout(function () { b.classList.remove('wrong'); }, 500);
          }
        });
      });
    }
    renderRound();
  }
})();
