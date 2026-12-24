(function () {
  'use strict';
  var L = window.Learn;
  var F = window.Fun;
  var U = window.UI;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var weekId = q.week || '2027-01-w1';
  var classId = q.class || '';
  var path = 'subjects/english/' + weekId.slice(0, 4) + '/' + weekId.slice(5) + '.json';
  var SPEAKER = U.icons ? U.icons.speaker : '';
  var TYPE_EN = {
    '新知岛': 'New Words', '听力屋': 'Listening', '故事会': 'Story Time', '输出台': 'Speak Up'
  };

  if (F) F.init();

  fetch(path).then(function (res) {
    if (!res.ok) throw new Error('Class not found');
    return res.json();
  }).then(function (week) {
    var classes = week.classes || [];
    var idx = 0;
    if (classId) {
      var found = classes.findIndex(function (c) { return c.id === classId || c.no === Number(classId); });
      if (found >= 0) idx = found;
    }
    var lesson = classes[idx];
    if (!lesson) throw new Error('No content');
    render(week, classes, idx, lesson);
  }).catch(function (err) {
    document.getElementById('kid-content').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });

  function shuffle(arr) {
    return arr.slice().sort(function () { return Math.random() - 0.5; });
  }

  function render(week, classes, idx, lesson) {
    document.title = lesson.title + ' · 小小学习营';
    var back = document.getElementById('kid-back');
    if (back) back.href = 'class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(lesson.id);

    document.getElementById('kid-dots').innerHTML = classes.map(function (c, i) {
      var href = 'kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(c.id);
      return '<a class="kid-dot' + (i === idx ? ' active' : '') + '" href="' + href + '" title="' +
        esc(TYPE_EN[c.typeName] || c.typeName) + '">' + (i + 1) + '</a>';
    }).join('');

    var vocab = lesson.vocab || [];
    var cards = vocab.map(function (v) {
      var pic = v.img
        ? '<img class="kid-card-img" src="assets/images/' + esc(v.img) + '" alt="' + esc(v.word) + '">'
        : '<span class="kid-card-emoji">' + (F ? F.emojiFor(v.word) : '•') + '</span>';
      return '<div class="kid-card" data-word="' + esc(v.word) + '" data-speak="' + esc(v.word) + '">' +
        '<button class="kid-card-btn" aria-label="Play ' + esc(v.word) + '">' + pic + '</button>' +
        '<div class="kid-card-word">' + esc(v.word) + '</div>' +
        '<div class="kid-card-zh">' + esc(v.zh) + '</div>' +
        '<div class="kid-card-spk">' + SPEAKER + '</div>' +
        '</div>';
    }).join('');

    var sentences = (lesson.sentences || []).map(function (s) {
      return '<button class="kid-say" data-speak="' + esc(s.en) + '">' +
        '<span class="kid-say-ico">' + SPEAKER + '</span>' +
        '<span><span class="kid-say-en">' + esc(s.en) + '</span>' +
        '<span class="kid-say-zh">' + esc(s.zh) + '</span></span></button>';
    }).join('');

    var song = lesson.song && window.Songs ? window.Songs.render(lesson.song) : '';
    var storyClass = classes.filter(function (c) { return c.type === 'story'; })[0] || classes[0];
    var bookBtn = week.book
      ? '<section class="kid-block"><h2>Read a Book</h2>' +
        '<a class="kid-next" href="book.html?week=' + encodeURIComponent(weekId) +
        '&class=' + encodeURIComponent(storyClass.id) + '">' + esc(week.book.title) + '</a></section>'
      : '';
    var next = classes[idx + 1];
    var nextBtn = next
      ? '<a class="kid-next" href="kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(next.id) + '">Next: ' + esc(TYPE_EN[next.typeName] || next.typeName) + '</a>'
      : '<a class="kid-next" href="subject.html?subject=english">All Done</a>';

    var typeEn = TYPE_EN[lesson.typeName] || lesson.typeName;
    var html =
      '<div class="kid-hero">' +
      '<div class="kid-mascot">' + (F ? F.mascot('happy') : '') + '</div>' +
      '<div><div class="kid-kicker">' + esc(typeEn) + ' · Lesson ' + lesson.no + '</div>' +
      '<h1>' + esc(lesson.enTitle) + '</h1>' +
      '<div class="kid-en">' + esc(lesson.title) + '</div></div>' +
      '<button class="kid-hero-btn" id="kid-start">Let\'s Start</button></div>' +

      '<section class="kid-block"><h2>Tap & Listen</h2>' +
      '<div class="kid-cards">' + cards + '</div></section>' +

      (sentences ? '<section class="kid-block"><h2>Say It Out Loud</h2>' +
        '<div class="kid-says">' + sentences + '</div></section>' : '') +

      '<section class="kid-block"><h2>Listen & Find</h2>' +
      '<div class="kid-game" id="kid-game"></div></section>' +

      (song ? '<section class="kid-block"><h2>Song of the Week</h2>' + song + '</section>' : '') +
      bookBtn +

      '<div class="kid-finish">' + nextBtn + '</div>';

    var box = document.getElementById('kid-content');
    box.innerHTML = html;
    bind(box, vocab, lesson, week);
  }

  function bind(box, vocab, lesson, week) {
    box.addEventListener('click', function (e) {
      var el = e.target.closest('[data-speak]');
      if (!el) return;
      if (F) F.play('tap');
      var word = el.getAttribute('data-speak');
      L.speak(word, 0.8, function () { el.classList.add('speaking'); },
        function () { el.classList.remove('speaking'); });
    });
    var start = document.getElementById('kid-start');
    if (start && vocab.length) {
      start.addEventListener('click', function () {
        if (F) F.play('tap');
        L.speak(vocab[0].word, 0.8);
      });
    }

    var game = document.getElementById('kid-game');
    if (!game || vocab.length < 2) return;
    var round = 0, total = Math.min(5, vocab.length), pool = shuffle(vocab).slice(0, total);

    function renderRound() {
      if (round >= pool.length) {
        game.innerHTML = '<div class="kid-game-done">Well done!' +
          '<button class="kid-again">Play Again</button></div>';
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
      game.innerHTML = '<div class="kid-game-ask"><button class="kid-game-play" id="kid-game-play">' +
        SPEAKER + ' Listen</button></div>' +
        '<div class="kid-game-opts">' + opts.map(function (o) {
          var pic = o.img
            ? '<img src="assets/images/' + esc(o.img) + '" alt="">'
            : '<span>' + (F ? F.emojiFor(o.word) : '•') + '</span>';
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
