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

  var ICON = {
    drag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/></svg>',
    tear: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7l-1 3 1 3-1 3 1 3-1 3H4z"/><path d="M20 4h-7l1 3-1 3 1 3-1 3 1 3h7z"/></svg>',
    memory: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="12" height="12" rx="2"/><path d="M9 20h9a2 2 0 0 0 2-2V9"/></svg>',
    listen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>'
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
  function picHtml(v, cls) {
    return v.img
      ? '<img class="' + cls + '" src="assets/images/' + esc(v.img) + '" alt="' + esc(v.word) + '" draggable="false">'
      : '<span class="' + cls + '">' + (F ? F.emojiFor(v.word) : '•') + '</span>';
  }
  function say(word, rate) {
    if (F) F.play('tap');
    L.speak(word, rate || 0.8);
  }
  function cheer(n) {
    if (F) { F.play('correct'); F.confetti(n || 14); }
  }

  /* 通用指针拖拽：兼容鼠标与触屏，松手回调 (dx, dy, e) */
  function draggable(el, onDrop) {
    var active = null, sx = 0, sy = 0, dx = 0, dy = 0;
    el.addEventListener('pointerdown', function (e) {
      active = e.pointerId; sx = e.clientX; sy = e.clientY; dx = 0; dy = 0;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      el.classList.add('dragging');
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (active !== e.pointerId) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    });
    function end(e) {
      if (active !== e.pointerId) return;
      active = null;
      el.classList.remove('dragging');
      onDrop(dx, dy, e);
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', function (e) {
      if (active !== e.pointerId) return;
      active = null; el.classList.remove('dragging');
      el.style.transform = '';
    });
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
    var typeEn = TYPE_EN[lesson.typeName] || lesson.typeName;
    var next = classes[idx + 1];
    var nextBtn = next
      ? '<a class="kid-next" href="kid.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(next.id) + '">Next: ' + esc(TYPE_EN[next.typeName] || next.typeName) + '</a>'
      : '<a class="kid-next" href="subject.html?subject=english">All Done</a>';

    var games = [
      { key: 'drag', label: 'Match', icon: ICON.drag },
      { key: 'tear', label: 'Puzzle', icon: ICON.tear },
      { key: 'memory', label: 'Memory', icon: ICON.memory },
      { key: 'listen', label: 'Listen', icon: ICON.listen }
    ];
    var nav = games.map(function (g, i) {
      return '<button class="game-tab' + (i === 0 ? ' active' : '') + '" data-game="' + g.key + '">' +
        g.icon + '<span>' + g.label + '</span></button>';
    }).join('');

    var html =
      '<div class="kid-hero">' +
      '<div class="kid-mascot">' + (F ? F.mascot('happy') : '') + '</div>' +
      '<div><div class="kid-kicker">' + esc(typeEn) + ' · Lesson ' + lesson.no + '</div>' +
      '<h1>' + esc(lesson.enTitle) + '</h1>' +
      '<div class="kid-en">' + esc(lesson.title) + '</div></div></div>' +

      '<div class="game-bar" id="game-bar">' + nav + '</div>' +
      '<section class="game-stage" id="game-stage"></section>' +

      '<div class="kid-finish">' + nextBtn + '</div>';

    var box = document.getElementById('kid-content');
    box.innerHTML = html;
    bindGames(box, vocab, lesson, week);
  }

  function bindGames(box, vocab, lesson, week) {
    var stage = document.getElementById('game-stage');
    var bar = document.getElementById('game-bar');

    function doneHtml(title) {
      return '<div class="game-done"><div class="game-done-star">★</div><h2>' + title + '</h2>' +
        '<button class="game-replay">Play Again</button></div>';
    }
    function bindReplay(fn) {
      var b = stage.querySelector('.game-replay');
      if (b) b.addEventListener('click', fn);
    }

    /* 游戏 1：拖动单词卡到动物图卡配对 */
    function gameDrag() {
      var items = shuffle(vocab).slice(0, Math.min(4, vocab.length));
      if (items.length < 2) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var words = shuffle(items);
      var matched = 0;
      stage.innerHTML =
        '<div class="game-head"><h2>Drag the word to the picture</h2><span class="game-hint">Tap a word to hear it</span></div>' +
        '<div class="drop-grid" id="drop-grid">' + items.map(function (v) {
          return '<div class="drop-slot" data-slot="' + esc(v.word) + '">' +
            '<div class="drop-pic">' + picHtml(v, 'drop-pic-img') + '</div>' +
            '<div class="drop-target"><span>Drop here</span></div></div>';
        }).join('') + '</div>' +
        '<div class="word-tray" id="word-tray">' + words.map(function (v) {
          return '<button class="word-tile" data-word="' + esc(v.word) + '">' + esc(v.word) + '</button>';
        }).join('') + '</div>';

      function finishIfDone() {
        if (matched < items.length) return;
        stage.innerHTML = doneHtml('All Matched!');
        cheer(40);
        bindReplay(gameDrag);
      }
      var selected = null;
      stage.querySelectorAll('.word-tile').forEach(function (tile) {
        var word = tile.getAttribute('data-word');
        // 点击选中降级交互（不便拖动时：点词再点图）
        tile.addEventListener('click', function () {
          if (tile.classList.contains('placed')) return;
          say(word);
          stage.querySelectorAll('.word-tile').forEach(function (t) { t.classList.remove('selected'); });
          tile.classList.add('selected');
          selected = tile;
        });
        draggable(tile, function (dx, dy) {
          var r = tile.getBoundingClientRect();
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          var hit = null;
          stage.querySelectorAll('.drop-slot').forEach(function (slot) {
            if (slot.classList.contains('filled')) return;
            var sr = slot.getBoundingClientRect();
            if (cx >= sr.left && cx <= sr.right && cy >= sr.top && cy <= sr.bottom) hit = slot;
          });
          if (hit && hit.getAttribute('data-slot') === word) {
            place(tile, hit, word);
          } else {
            tile.style.transform = '';
            if (hit && F) F.play('wrong');
          }
        });
      });
      stage.querySelectorAll('.drop-slot').forEach(function (slot) {
        slot.addEventListener('click', function () {
          if (!selected || slot.classList.contains('filled')) return;
          var word = selected.getAttribute('data-word');
          if (slot.getAttribute('data-slot') === word) place(selected, slot, word);
          else { if (F) F.play('wrong'); slot.classList.remove('wrong'); void slot.offsetWidth; slot.classList.add('wrong'); }
        });
      });
      function place(tile, slot, word) {
        tile.classList.remove('selected');
        tile.style.transform = '';
        tile.classList.add('placed');
        slot.classList.add('filled');
        slot.querySelector('.drop-target').innerHTML = '<span class="drop-word">' + esc(word) + '</span>';
        matched++;
        say(word);
        cheer(10);
        if (selected === tile) selected = null;
        setTimeout(finishIfDone, 500);
      }
    }

    /* 游戏 2：撕纸拼图（整张「图片+单词」卡撕成 3 片，从多个候选中挑出并拖动拼接，拼完合成整体） */
    function gameTear() {
      var items = shuffle(vocab).slice(0, Math.min(3, vocab.length));
      if (!items.length) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var ROWS = 3, PH = 90; // 3 片，每片高 90px，拼合后总高 270px
      var round = 0;

      function cardInner(v) {
        return '<div class="pz-card">' +
          '<div class="pz-pic">' + picHtml(v, 'pz-pic-img') + '</div>' +
          '<div class="pz-word">' + esc(v.word) + '</div>' +
          '</div>';
      }
      function pieceHtml(v, row, tag) {
        return '<div class="pz-piece tear-row-' + row + (tag ? ' ' + tag : '') + '"' +
          ' data-row="' + row + '" data-word="' + esc(v.word) + '">' +
          '<div class="pz-inner" style="top:' + (-row * PH) + 'px">' + cardInner(v) + '</div></div>';
      }

      function show() {
        if (round >= items.length) {
          stage.innerHTML = doneHtml('All Pieces Joined!');
          cheer(40);
          bindReplay(gameTear);
          return;
        }
        var v = items[round];
        var others = vocab.filter(function (x) { return x.word !== v.word; });
        var decoy = shuffle(others)[0] || v;
        var candidates = [0, 1, 2].map(function (r) { return { v: v, row: r }; });
        // 加入 1~2 片干扰纸片，让孩子真正「选择」
        candidates.push({ v: decoy, row: Math.floor(Math.random() * 3) });
        if (others.length > 1) {
          var decoy2 = shuffle(others)[1];
          candidates.push({ v: decoy2, row: Math.floor(Math.random() * 3) });
        }
        candidates = shuffle(candidates);

        stage.innerHTML =
          '<div class="game-head"><h2>Pick &amp; join the torn pieces</h2>' +
          '<button class="game-play-mini" id="tear-hint">' + SPEAKER + ' Hint</button></div>' +
          '<div class="pz-board" id="pz-board">' +
          [0, 1, 2].map(function (r) {
            return '<div class="pz-slot" data-row="' + r + '"><span class="pz-slot-no">' + (r + 1) + '</span></div>';
          }).join('') +
          '</div>' +
          '<div class="pz-tray" id="pz-tray">' +
          candidates.map(function (c) { return pieceHtml(c.v, c.row); }).join('') +
          '</div>' +
          '<div class="game-progress">' + (round + 1) + ' / ' + items.length + '</div>';
        document.getElementById('tear-hint').addEventListener('click', function () { say(v.word); });

        var board = document.getElementById('pz-board');
        var slots = board.querySelectorAll('.pz-slot');
        var placed = 0;

        stage.querySelectorAll('.pz-tray .pz-piece').forEach(function (piece) {
          draggable(piece, function (dx, dy) {
            var pr = piece.getBoundingClientRect();
            var cx = pr.left + pr.width / 2, cy = pr.top + pr.height / 2;
            var hit = null;
            slots.forEach(function (slot) {
              if (slot.classList.contains('filled')) return;
              var sr = slot.getBoundingClientRect();
              if (cx >= sr.left && cx <= sr.right && cy >= sr.top && cy <= sr.bottom) hit = slot;
            });
            var ok = hit && hit.getAttribute('data-row') === piece.getAttribute('data-row') &&
              piece.getAttribute('data-word') === v.word;
            if (ok) {
              piece.style.transform = '';
              piece.classList.add('locked');
              hit.innerHTML = '';
              hit.classList.add('filled');
              hit.appendChild(piece);
              placed++;
              say(v.word);
              cheer(8);
              if (placed === ROWS) {
                board.classList.add('assembled');
                say(v.word);
                cheer(24);
                round++;
                setTimeout(show, 1400);
              }
            } else {
              piece.style.transform = '';
              if (hit && F) F.play('wrong');
            }
          });
        });
      }
      show();
    }

    /* 游戏 3：翻卡记忆（图片卡 ↔ 单词卡配对） */
    function gameMemory() {
      var items = shuffle(vocab).slice(0, Math.min(3, vocab.length));
      if (items.length < 2) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var deck = [];
      items.forEach(function (v) {
        deck.push({ key: v.word, type: 'pic', v: v });
        deck.push({ key: v.word, type: 'word', v: v });
      });
      deck = shuffle(deck);
      var flipped = [], matched = 0, lock = false;
      stage.innerHTML = '<div class="game-head"><h2>Find the matching pairs</h2>' +
        '<span class="game-hint">Picture + Word</span></div>' +
        '<div class="memory-grid">' + deck.map(function (c, i) {
          var face = c.type === 'pic' ? picHtml(c.v, 'mem-pic-img') : '<span class="mem-word">' + esc(c.v.word) + '</span>';
          return '<button class="mem-card" data-i="' + i + '" data-key="' + esc(c.key) + '">' +
            '<span class="mem-back"></span><span class="mem-face">' + face + '</span></button>';
        }).join('') + '</div>';
      stage.querySelectorAll('.mem-card').forEach(function (card) {
        card.addEventListener('click', function () {
          if (lock || card.classList.contains('open') || card.classList.contains('done')) return;
          card.classList.add('open');
          flipped.push(card);
          var key = card.getAttribute('data-key');
          say(key);
          if (flipped.length === 2) {
            lock = true;
            if (flipped[0].getAttribute('data-key') === key && flipped[0] !== card) {
              flipped.forEach(function (c) { c.classList.add('done'); });
              matched++;
              cheer(10);
              flipped = []; lock = false;
              if (matched === items.length) setTimeout(function () {
                stage.innerHTML = doneHtml('Great Memory!');
                cheer(40);
                bindReplay(gameMemory);
              }, 600);
            } else {
              setTimeout(function () {
                flipped.forEach(function (c) { c.classList.remove('open'); });
                flipped = []; lock = false;
              }, 850);
            }
          }
        });
      });
    }

    /* 游戏 4：听音找图 */
    function gameListen() {
      var total = Math.min(5, vocab.length), pool = shuffle(vocab).slice(0, total), round = 0;
      function renderRound() {
        if (round >= pool.length) {
          stage.innerHTML = doneHtml('Well Done!');
          cheer(40);
          bindReplay(gameListen);
          return;
        }
        var target = pool[round];
        var opts = shuffle(vocab.slice(0, 6)).slice(0, 3);
        if (opts.indexOf(target) < 0) opts[0] = target;
        opts = shuffle(opts);
        stage.innerHTML =
          '<div class="game-head"><h2>Listen and find the picture</h2></div>' +
          '<div class="kid-game-ask"><button class="kid-game-play" id="kid-game-play">' + SPEAKER + ' Listen</button></div>' +
          '<div class="kid-game-opts">' + opts.map(function (o) {
            return '<button class="kid-game-opt" data-pick="' + esc(o.word) + '">' + picHtml(o, 'opt-pic') +
              '<small>' + esc(o.word) + '</small></button>';
          }).join('') + '</div>';
        document.getElementById('kid-game-play').addEventListener('click', function () { say(target.word, 0.78); });
        stage.querySelectorAll('.kid-game-opt').forEach(function (b) {
          b.addEventListener('click', function () {
            if (b.getAttribute('data-pick') === target.word) {
              b.classList.add('correct');
              say(target.word);
              cheer(12);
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

    var map = { drag: gameDrag, tear: gameTear, memory: gameMemory, listen: gameListen };
    bar.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-game]');
      if (!tab) return;
      bar.querySelectorAll('.game-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      map[tab.getAttribute('data-game')]();
    });
    gameDrag();
  }
})();
