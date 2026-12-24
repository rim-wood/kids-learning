(function () {
  'use strict';
  var L = window.Learn;
  var U = window.UI;
  var F = window.Fun;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var sid = q.subject || 'english';

  document.getElementById('header').innerHTML = U.renderHeader(sid);
  document.getElementById('footer').innerHTML = U.renderFooter();
  document.getElementById('page-mascot').innerHTML = F ? F.mascot('happy') : '';
  if (F) F.init();

  var meta = L.getSubjectMeta(sid);
  L.loadSubject(sid).then(function (data) {
    var lessons = data.lessons || [];
    var idx = lessons.findIndex(function (x) { return x.id === q.lesson; });
    if (idx < 0) idx = 0;
    var lesson = lessons[idx];
    if (!lesson) {
      document.getElementById('lesson-body').innerHTML = '<div class="empty">暂无课程内容</div>';
      return;
    }

    var cat = L.getCategory(sid, lesson.category) || { name: '综合', color: '#888' };
    document.title = lesson.title + ' · ' + L.config.title;
    document.getElementById('crumb-subject').textContent = meta.name;
    document.getElementById('crumb-subject').href = 'subject.html?subject=' + encodeURIComponent(sid);
    document.getElementById('crumb-lesson').textContent = lesson.title;
    document.getElementById('lesson-title').textContent = lesson.title + (lesson.enTitle ? ' · ' + lesson.enTitle : '');
    var monthIcon = F ? F.monthEmoji(lesson.category) : '⭐';
    document.getElementById('lesson-meta').innerHTML =
      '<span class="tag" style="background:' + esc(cat.color) + '1f;color:' + esc(cat.color) + '">' + monthIcon + ' ' + esc(cat.name) + '</span> ' +
      esc(lesson.level || '入门') + (lesson.age ? ' · ' + esc(lesson.age) : '') +
      (lesson.minutes ? ' · 约 ' + lesson.minutes + ' 分钟' : '');

    var btnDone = document.getElementById('btn-done');
    function refreshDone() {
      var done = L.isDone(sid, lesson.id);
      btnDone.textContent = done ? 'Done (click to undo)' : 'Mark as Done';
      btnDone.className = done ? 'btn btn-ghost' : 'btn btn-primary';
    }
    refreshDone();
    btnDone.addEventListener('click', function () {
      var wasDone = L.toggleDone(sid, lesson.id);
      refreshDone();
      if (wasDone && F) { F.play('done'); F.confetti(); }
    });

    var body = document.getElementById('lesson-body');
    var html = '';

    if (lesson.tip) {
      html += '<div class="tip-box"><strong>A Note for Parents</strong>' + esc(lesson.tip) + '</div><div style="height:22px"></div>';
    }

    var vocab = lesson.vocab || [];
    html += '<section class="panel"><div class="panel-head"><div>' +
      '<h2>Word Cards</h2><span class="hint">点击卡片翻转中英文，点击喇叭听发音</span></div>' +
      '<button class="btn btn-ghost btn-sm" id="btn-reset-cards">重置卡片</button></div>' +
      '<div class="vocab-grid" id="vocab-grid">' + vocab.map(function (v, i) {
        var pic = F ? F.emojiFor(v.word) : '✨';
        return '<div class="vocab-card" data-i="' + i + '">' +
          '<button class="vocab-speak" data-speak="' + esc(v.word) + '" aria-label="朗读 ' + esc(v.word) + '">' + U.icons.speaker + '</button>' +
          '<div class="vocab-emoji" aria-hidden="true">' + pic + '</div>' +
          '<div class="vocab-word">' + esc(v.word) + '</div>' +
          (v.ipa ? '<div class="vocab-ipa">' + esc(v.ipa) + '</div>' : '') +
          '<div class="vocab-zh" hidden>' + esc(v.zh) + '</div>' +
          (v.example ? '<div class="vocab-example" hidden>' + esc(v.example) + '</div>' : '') +
          '</div>';
      }).join('') + '</div></section>';

    var sentences = lesson.sentences || [];
    if (sentences.length) {
      html += '<section class="panel"><div class="panel-head"><div>' +
        '<h2>Key Sentences</h2><span class="hint">先听一遍，再带孩子一起大声读</span></div></div>' +
        '<div class="sentence-list">' + sentences.map(function (s, i) {
          var pic = F ? F.emojiFor(s.en) : '💬';
          if (pic === '🔤') pic = ['💬', '🗣️', '🎈', '⭐'][i % 4];
          return '<div class="sentence-row"><div>' +
            '<span class="sentence-emoji" aria-hidden="true">' + pic + '</span>' +
            '<div><div class="sentence-en">' + esc(s.en) + '</div>' +
            (s.zh ? '<div class="sentence-zh">' + esc(s.zh) + '</div>' : '') +
            '</div></div><button class="icon-btn" data-speak="' + esc(s.en) + '" aria-label="朗读句子">' + U.icons.speaker + '</button></div>';
        }).join('') + '</div></section>';
    }

    if (lesson.notes && lesson.notes.length) {
      html += '<section class="panel"><div class="panel-head"><h2>Notes &amp; Book List</h2></div>' +
        '<ul class="note-list">' + lesson.notes.map(function (n) {
          return '<li>' + (n.indexOf('：') > 0
            ? '<strong>' + esc(n.split('：')[0]) + '：</strong>' + esc(n.split('：').slice(1).join('：'))
            : esc(n)) + '</li>';
        }).join('') + '</ul></section>';
    }

    if (vocab.length >= 4) {
      html += '<section class="panel"><div class="panel-head"><div>' +
        '<h2>Quick Quiz</h2><span class="hint">看中文，选出对应的英文单词（共 5 题）</span></div></div>' +
        '<div id="quiz"></div></section>';
    }

    body.innerHTML = html;

    function markSpeaking(btn, on) {
      btn.classList.toggle('speaking', on);
    }
    var activeBtn = null;
    body.addEventListener('click', function (e) {
      var speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        e.stopPropagation();
        if (F) F.play('tap');
        if (activeBtn) markSpeaking(activeBtn, false);
        activeBtn = speakBtn;
        L.speak(speakBtn.getAttribute('data-speak'), 0.82, function () {
          markSpeaking(speakBtn, true);
          var card = speakBtn.closest('.vocab-card');
          if (card) card.classList.add('speaking');
        }, function () {
          markSpeaking(speakBtn, false);
          var card = speakBtn.closest('.vocab-card');
          if (card) card.classList.remove('speaking');
          if (activeBtn === speakBtn) activeBtn = null;
        });
        return;
      }
      var card = e.target.closest('.vocab-card');
      if (card) {
        if (F) F.play('flip');
        card.classList.toggle('flipped');
        var showZh = card.classList.contains('flipped');
        card.querySelectorAll('.vocab-zh, .vocab-example').forEach(function (el) {
          el.hidden = !showZh;
        });
        L.speak(card.querySelector('.vocab-word').textContent, 0.82);
      }
    });

    document.getElementById('btn-reset-cards').addEventListener('click', function () {
      body.querySelectorAll('.vocab-card').forEach(function (card) {
        card.classList.remove('flipped');
        card.querySelectorAll('.vocab-zh, .vocab-example').forEach(function (el) { el.hidden = true; });
      });
    });

    var readAll = document.getElementById('btn-read-all');
    readAll.addEventListener('click', function () {
      var i = 0;
      function next() {
        if (i >= vocab.length) { readAll.disabled = false; readAll.textContent = '朗读全部单词'; return; }
        readAll.disabled = true;
        readAll.textContent = '朗读中 ' + (i + 1) + '/' + vocab.length;
        var word = vocab[i++].word;
        L.speak(word, 0.78, null, function (ok) {
          setTimeout(next, ok ? 350 : 0);
        });
      }
      L.stopSpeaking();
      next();
    });

    if (vocab.length >= 4) setupQuiz(vocab);

    var pager = document.getElementById('pager');
    var prev = lessons[idx - 1];
    var nextLesson = lessons[idx + 1];
    pager.innerHTML =
      (prev ? '<a class="btn btn-ghost" href="lesson.html?subject=' + encodeURIComponent(sid) + '&lesson=' + encodeURIComponent(prev.id) + '">← 上一节：' + esc(prev.title) + '</a>' : '<span></span>') +
      (nextLesson ? '<a class="btn btn-ghost" href="lesson.html?subject=' + encodeURIComponent(sid) + '&lesson=' + encodeURIComponent(nextLesson.id) + '">下一节：' + esc(nextLesson.title) + ' →</a>' : '<span></span>');
  }).catch(function (err) {
    document.getElementById('lesson-body').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });

  function setupQuiz(vocab) {
    var box = document.getElementById('quiz');
    var pool = vocab.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 5);
    var step = 0, score = 0, locked = false;

    function shuffle(arr) {
      return arr.slice().sort(function () { return Math.random() - 0.5; });
    }

    function questionMarkup() {
      var item = pool[step];
      var distractors = vocab.filter(function (v) { return v.word !== item.word; })
        .sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      var options = shuffle([item].concat(distractors));
      return '<div class="quiz-progress">第 ' + (step + 1) + ' / ' + pool.length + ' 题</div>' +
        '<div class="quiz-question">' + esc(item.zh) + '</div>' +
        '<div class="quiz-options">' + options.map(function (o) {
          var pic = F ? F.emojiFor(o.word) : '✨';
          return '<button class="quiz-option" data-answer="' + (o.word === item.word ? '1' : '0') + '">' +
            '<span class="quiz-emoji" aria-hidden="true">' + pic + '</span>' + esc(o.word) + '</button>';
        }).join('') + '</div>';
    }

    function renderResult() {
      L.speak('Well done!', 0.9);
      if (F) { F.play('cheer'); F.confetti(score === pool.length ? 42 : 24); }
      box.innerHTML = '<div class="quiz-result"><h3>答对 ' + score + ' / ' + pool.length + ' 题</h3>' +
        '<p style="color:var(--muted)">' + (score === pool.length ? '太棒了，全部答对！' : '继续练习，会越来越熟练！') + '</p>' +
        '<button class="btn btn-primary btn-sm" id="quiz-retry">再测一次</button></div>';
      document.getElementById('quiz-retry').addEventListener('click', function () {
        pool = vocab.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 5);
        step = 0; score = 0; locked = false;
        render();
      });
    }

    function render() {
      if (step >= pool.length) { renderResult(); return; }
      locked = false;
      box.innerHTML = questionMarkup();
    }

    box.addEventListener('click', function (e) {
      var btn = e.target.closest('.quiz-option');
      if (!btn || locked) return;
      locked = true;
      var correct = btn.getAttribute('data-answer') === '1';
      if (correct) {
        score++;
        btn.classList.add('correct');
        if (F) { F.play('correct'); F.confetti(14); }
      } else {
        btn.classList.add('wrong');
        if (F) F.play('wrong');
        box.querySelectorAll('.quiz-option[data-answer="1"]').forEach(function (b) { b.classList.add('correct'); });
      }
      var item = pool[step];
      L.speak(item.word, 0.82);
      setTimeout(function () { step++; render(); }, 1100);
    });

    render();
  }
})();
