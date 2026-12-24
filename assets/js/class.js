(function () {
  'use strict';
  var L = window.Learn;
  var U = window.UI;
  var F = window.Fun;
  var esc = L.escapeHtml;
  var q = L.getQuery();
  var weekId = q.week || '2027-01-w1';
  var classId = q.class || '';

  var STEP_EN = {
    '热身歌': 'Warm-up Song', '儿歌热身': 'Song Warm-up', '新知呈现': 'Presentation',
    '快闪操练': 'Flashcard Practice', '听力指认': 'Listening & Pointing',
    '配对游戏': 'Matching Game', '绘本共读': 'Shared Reading', '颜色叠加': 'Adding Colours',
    '词汇快闪': 'Word Flashcards', '手偶对话': 'Puppet Dialogue',
    '小测验': 'Quick Quiz', '收尾': 'Wrap-up'
  };
  var TYPE_EN = {
    '新知岛': 'New Words', '听力屋': 'Listening', '故事会': 'Story Time', '输出台': 'Speak Up'
  };
  var SPEAKER = U.icons ? U.icons.speaker : '';

  document.getElementById('header').innerHTML = U.renderHeader('english');
  document.getElementById('footer').innerHTML = U.renderFooter();
  if (F) F.init();

  var path = 'subjects/english/' + weekId.slice(0, 4) + '/' + weekId.slice(5) + '.json';

  fetch(path).then(function (res) {
    if (!res.ok) throw new Error('Class not found: ' + path);
    return res.json();
  }).then(function (week) {
    var classes = week.classes || [];
    var idx = 0;
    if (classId) {
      var found = classes.findIndex(function (c) { return c.id === classId || c.no === Number(classId); });
      if (found >= 0) idx = found;
    }
    var lesson = classes[idx];
    if (!lesson) throw new Error('No lessons this week');
    render(week, classes, idx, lesson);
  }).catch(function (err) {
    document.getElementById('class-content').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });

  function inlineBookMarkup(book) {
    var pages = book.pages || [];
    return '<div class="inline-book" data-pages="' + esc(JSON.stringify(pages)) + '">' +
      '<div class="inline-book-stage"></div>' +
      '<div class="inline-book-nav">' +
      '<button class="inline-book-btn" data-book-prev>Previous</button>' +
      '<span class="inline-book-count"></span>' +
      '<button class="inline-book-btn" data-book-next>Next</button>' +
      '</div>' +
      (book.note ? '<div class="book-note">' + esc(book.note) + '</div>' : '') +
      '</div>';
  }

  function stepMarkup(step, i, book) {
    var name = STEP_EN[step.name] || step.name;
    return '<div class="class-step">' +
      '<div class="class-step-time">' + (i + 1) + '</div>' +
      '<div class="class-step-body">' +
      '<div class="class-step-head"><strong>' + esc(name) + '</strong>' +
      '<span class="class-step-time-label">' + esc(step.time) + '</span></div>' +
      (step.say ? '<div class="class-step-say"><button class="class-speak" data-speak="' + esc(step.say) + '" aria-label="Play audio">' + SPEAKER + '</button><span>' + esc(step.say) + '</span></div>' : '') +
      (step.do ? '<div class="class-step-do"><span class="class-step-label">How</span>' + esc(step.do) + '</div>' : '') +
      (step.tip ? '<div class="class-step-tip">' + esc(step.tip) + '</div>' : '') +
      (step.book && book ? inlineBookMarkup(book) : '') +
      (step.book && window.Resources ? window.Resources.renderBooks() : '') +
      '</div></div>';
  }

  function vocabMarkup(v) {
    var pic = v.img
      ? '<img class="class-vocab-img" src="assets/images/' + esc(v.img) + '" alt="' + esc(v.word) + '">'
      : '<span class="class-vocab-emoji">' + (F ? F.emojiFor(v.word) : '•') + '</span>';
    return '<div class="class-vocab-card">' +
      '<button class="class-vocab-speak" data-speak="' + esc(v.word) + '" aria-label="Play ' + esc(v.word) + '">' + pic + '</button>' +
      '<div class="class-vocab-word">' + esc(v.word) + '</div>' +
      '<div class="class-vocab-zh">' + esc(v.zh) + '</div>' +
      (v.example ? '<button class="class-example" data-speak="' + esc(v.example) + '">' + esc(v.example) + '</button>' : '') +
      '</div>';
  }

  function sentenceMarkup(s) {
    return '<div class="class-sentence-row"><button class="class-speak" data-speak="' + esc(s.en) + '" aria-label="Play audio">' + SPEAKER + '</button>' +
      '<div><div class="class-sentence-en">' + esc(s.en) + '</div>' +
      '<div class="class-sentence-zh">' + esc(s.zh) + '</div></div></div>';
  }

  function quizMarkup(quiz) {
    return quiz.map(function (item, i) {
      var opts = item.options.slice().sort(function () { return Math.random() - 0.5; });
      return '<div class="class-quiz-item" data-i="' + i + '" data-answer="' + esc(item.answer) + '">' +
        '<div class="class-quiz-q"><span class="class-quiz-num">' + (i + 1) + '</span> ' + esc(item.q) + '</div>' +
        '<div class="class-quiz-options">' + opts.map(function (o) {
          return '<button class="class-quiz-opt" data-word="' + esc(o) + '">' + esc(o) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
  }

  function render(week, classes, idx, lesson) {
    document.title = lesson.title + ' · 小小学习营';
    document.getElementById('crumb-week').textContent = week.title;
    var kidLink = document.getElementById('kid-link');
    if (kidLink) kidLink.href = 'kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(lesson.id);

    var typeEn = TYPE_EN[lesson.typeName] || lesson.typeName;
    var tabs = classes.map(function (c, i) {
      var href = 'class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(c.id);
      var label = TYPE_EN[c.typeName] || c.typeName;
      return '<a class="class-tab' + (i === idx ? ' active' : '') + '" href="' + href + '">' +
        '<span class="class-tab-name">' + esc(label) + '</span>' +
        '<span class="class-tab-no">' + c.no + '</span></a>';
    }).join('');

    var isLast = idx === classes.length - 1;
    var next = !isLast ? classes[idx + 1] : null;
    var nextBtn = next
      ? '<a class="btn btn-primary" href="class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(next.id) + '">Next: ' + esc(TYPE_EN[next.typeName] || next.typeName) + '</a>'
      : '<a class="btn btn-ghost" href="subject.html?subject=english">Back to Courses</a>';

    var outputTag = lesson.outputLevel === 'zero' ? 'Listening only'
      : lesson.outputLevel === 'low' ? 'Repeat if ready' : 'Speaking time';

    var heroPic = lesson.scene
      ? '<img class="class-hero-scene" src="assets/images/' + esc(lesson.scene) + '" alt="">'
      : (F ? F.mascot('happy') : '');
    var songBox = lesson.song && window.Songs ? window.Songs.render(lesson.song) : '';
    var storyClass = classes.filter(function (c) { return c.type === 'story'; })[0] || classes[0];
    var bookBtn = week.book
      ? '<div class="class-book-entry"><span>Picture Book · ' + esc(week.book.title) + '</span>' +
        '<a class="btn btn-primary btn-sm" href="book.html?week=' + encodeURIComponent(weekId) +
        '&class=' + encodeURIComponent(storyClass.id) + '">Read Together</a></div>'
      : '';

    var html =
      '<div class="class-hero">' +
      '<div class="class-mascot">' + heroPic + '</div>' +
      '<div class="class-hero-main">' +
      '<div class="class-kicker">Week ' + lesson.no + ' · ' + esc(typeEn) + '</div>' +
      '<h1>' + esc(lesson.title) + '</h1>' +
      '<div class="class-en">' + esc(lesson.enTitle) + '</div>' +
      '<div class="class-hero-tags">' +
      '<span class="class-type-tag">' + esc(typeEn) + '</span>' +
      '<span class="class-tag">' + esc(lesson.minutes) + ' min</span>' +
      '<span class="class-tag">' + esc(outputTag) + '</span>' +
      '</div></div></div>' +

      '<div class="class-tabs">' + tabs + '</div>' +
      bookBtn +

      '<div class="class-goal-box"><div><strong>Lesson Goal</strong><p>' + esc(lesson.goal) + '</p>' +
      '<div class="class-output-hint">' + esc(lesson.outputHint) + '</div></div></div>' +

      '<section class="class-section"><div class="class-section-head"><h2>20-Minute Lesson Flow</h2>' +
      '<span class="class-section-sub">顺序固定，每一步都可以缩短</span></div>' +
      '<div class="class-steps">' + (lesson.steps || []).map(function (s, si) { return stepMarkup(s, si, week.book); }).join('') + '</div></section>' +

      '<section class="class-section"><div class="class-section-head"><h2>Word Cards</h2>' +
      '<span class="class-section-sub">点大图听发音，点例句听整句</span></div>' +
      '<div class="class-vocab-grid">' + (lesson.vocab || []).map(vocabMarkup).join('') + '</div></section>' +

      '<section class="class-section"><div class="class-section-head"><h2>Key Sentences</h2>' +
      '<span class="class-section-sub">先听一遍，再带孩子一起读</span></div>' +
      '<div class="class-sentences">' + (lesson.sentences || []).map(sentenceMarkup).join('') + '</div></section>' +

      (lesson.activity ? '<section class="class-section"><div class="class-section-head"><h2>Today\'s Game</h2></div>' +
        '<div class="class-activity"><h3>' + esc(lesson.activity.name) + '</h3>' +
        '<p>' + esc(lesson.activity.how) + '</p><div class="class-step-tip">' + esc(lesson.activity.tip) + '</div></div></section>' : '') +

      (songBox ? '<section class="class-section"><div class="class-section-head"><h2>Song of the Week</h2>' +
        '<span class="class-section-sub">附官方歌词与听原版搜索建议</span></div>' + songBox + '</section>' : '') +

      (lesson.quiz && lesson.quiz.length ? '<section class="class-section"><div class="class-section-head"><h2>5-Question Quiz</h2>' +
        '<span class="class-section-sub">看中文选英文，不计分，答错只重做</span></div>' +
        '<div id="class-quiz">' + quizMarkup(lesson.quiz) + '</div>' +
        '<div class="class-quiz-result" id="class-quiz-result" hidden></div></section>' : '') +

      '<div class="class-materials"><strong>What You\'ll Need</strong><span>' + esc(lesson.materials || '') + '</span></div>' +
      '<div class="class-parent-tip"><strong>A Note for Parents</strong><p>' + esc(lesson.parentTip || '') + '</p></div>' +

      '<div class="class-done-btn"><button class="btn btn-primary" id="btn-class-done">Mark as Done</button></div>' +
      '<div class="class-pager"><span></span>' + nextBtn + '</div>';

    document.getElementById('class-content').innerHTML = html;
    if (window.Songs) window.Songs.bind(document.getElementById('class-content'));
    bindEvents(lesson);
  }

  function bindEvents(lesson) {
    var box = document.getElementById('class-content');
    box.addEventListener('click', function (e) {
      var speak = e.target.closest('[data-speak]');
      if (speak) {
        e.preventDefault();
        if (F) F.play('tap');
        var btn = speak.classList.contains('class-speak') ? speak : null;
        L.speak(speak.getAttribute('data-speak'), 0.82,
          btn ? function () { btn.classList.add('speaking'); } : null,
          btn ? function () { btn.classList.remove('speaking'); } : null);
        return;
      }
      var opt = e.target.closest('.class-quiz-opt');
      if (opt) {
        var item = opt.closest('.class-quiz-item');
        if (item.classList.contains('done')) return;
        var correct = opt.getAttribute('data-word') === item.getAttribute('data-answer');
        if (correct) {
          item.classList.add('done');
          opt.classList.add('correct');
          if (F) { F.play('correct'); F.confetti(10); }
          L.speak(opt.getAttribute('data-word'), 0.82);
          updateQuizResult();
        } else {
          opt.classList.add('wrong');
          if (F) F.play('wrong');
          setTimeout(function () { opt.classList.remove('wrong'); }, 600);
        }
      }
    });

    box.querySelectorAll('.inline-book').forEach(function (el) {
      var pages = [];
      try { pages = JSON.parse(el.getAttribute('data-pages')) || []; } catch (e) {}
      var page = 0;
      var stage = el.querySelector('.inline-book-stage');
      var count = el.querySelector('.inline-book-count');
      function paint() {
        if (!pages.length) return;
        var p = pages[page];
        var full = (p.ask ? p.ask + ' ' : '') + p.en;
        stage.innerHTML =
          '<button class="inline-book-pic" data-speak="' + esc(full) + '" aria-label="Read page">' +
          '<img src="assets/images/' + esc(p.img) + '" alt=""></button>' +
          '<div class="inline-book-text">' +
          '<button class="inline-book-word" data-speak="' + esc(p.word) + '">' + esc(p.word) + '</button>' +
          (p.ask ? '<div class="inline-book-ask">' + esc(p.ask) + '</div>' : '') +
          '<div class="inline-book-en">' + esc(p.en) + '</div>' +
          '<div class="inline-book-zh">' + esc(p.zh) + '</div></div>';
        count.textContent = (page + 1) + ' / ' + pages.length;
      }
      el.querySelector('[data-book-prev]').addEventListener('click', function () {
        if (page > 0) { page--; if (F) F.play('flip'); paint(); }
      });
      el.querySelector('[data-book-next]').addEventListener('click', function () {
        if (page < pages.length - 1) { page++; if (F) F.play('flip'); paint(); }
      });
      paint();
    });

    var doneBtn = document.getElementById('btn-class-done');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        L.setDone('english', lesson.id, true);
        doneBtn.textContent = 'Done · Well done!';
        doneBtn.className = 'btn btn-ghost';
        if (F) { F.play('done'); F.confetti(); }
      });
    }
  }

  function updateQuizResult() {
    var all = document.querySelectorAll('.class-quiz-item');
    var done = document.querySelectorAll('.class-quiz-item.done');
    var result = document.getElementById('class-quiz-result');
    if (!result || !all.length) return;
    if (done.length === all.length) {
      result.hidden = false;
      result.innerHTML = 'All correct! Well done!';
      if (F) { F.play('cheer'); F.confetti(40); }
    }
  }
})();
