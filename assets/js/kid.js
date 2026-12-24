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
    listen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    word: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="7" height="7" rx="1.5"/><rect x="11" y="7" width="7" height="7" rx="1.5"/><path d="M20 7v7"/></svg>',
    build: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="7" height="7" rx="1.5"/><rect x="11" y="6" width="11" height="7" rx="1.5"/><rect x="2" y="15" width="16" height="4" rx="1"/></svg>'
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
    var color = F ? F.colorOf(v.word, v.zh) : null;
    if (color) return '<span class="' + cls + ' kid-swatch" style="background:' + color + '"></span>';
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

    var vocab = lesson.vocab || [];
    var typeEn = TYPE_EN[lesson.typeName] || lesson.typeName;

    var games = [
      { key: 'drag', label: 'Match', icon: ICON.drag },
      { key: 'tear', label: 'Puzzle', icon: ICON.tear },
      { key: 'memory', label: 'Memory', icon: ICON.memory },
      { key: 'listen', label: 'Listen', icon: ICON.listen },
      { key: 'word', label: 'Word', icon: ICON.word },
      { key: 'build', label: 'Sentence', icon: ICON.build }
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

      '<div class="kid-finish" id="game-footer"></div>';

    var box = document.getElementById('kid-content');
    box.innerHTML = html;
    bindGames(box, vocab, lesson, week, games);
  }

  function bindGames(box, vocab, lesson, week, games) {
    var stage = document.getElementById('game-stage');
    var bar = document.getElementById('game-bar');
    var footer = document.getElementById('game-footer');
    var current = 0;
    var map = {};

    function renderFooter() {
      footer.innerHTML = '<div class="game-progress-line">Game ' + (current + 1) + ' / ' + games.length + ' · ' + esc(games[current].label) + '</div>';
    }
    function selectGame(i) {
      current = i;
      bar.querySelectorAll('.game-tab').forEach(function (t, ti) {
        t.classList.toggle('active', ti === i);
      });
      renderFooter();
      map[games[i].key]();
    }
    function showFinale() {
      bar.querySelectorAll('.game-tab').forEach(function (t) { t.classList.remove('active'); });
      footer.innerHTML = '';
      stage.innerHTML = '<div class="game-finale"><div class="game-finale-star">★</div>' +
        '<h2>All Done! Well Played!</h2>' +
        '<p>You finished all ' + games.length + ' games.</p>' +
        '<div class="game-finale-actions">' +
        '<button class="game-replay" id="finale-again">Play Again</button>' +
        '<a class="kid-back" href="class.html?week=' + encodeURIComponent(weekId) + '&class=' + encodeURIComponent(lesson.id) + '">Parent Guide</a>' +
        '</div></div>';
      document.getElementById('finale-again').addEventListener('click', function () { selectGame(0); });
      if (F) { F.play('cheer'); F.confetti(60); }
    }

    function doneHtml(title) {
      var nextLabel = current === games.length - 1 ? 'Finish' : 'Next Game';
      return '<div class="game-done"><div class="game-done-star">★</div><h2>' + title + '</h2>' +
        '<button class="game-replay">Play Again</button>' +
        '<button class="game-next-inline">' + nextLabel + '</button></div>';
    }
    stage.addEventListener('click', function (e) {
      if (e.target.closest('.game-replay')) { map[games[current].key](); return; }
      if (e.target.closest('.game-next-inline')) {
        if (current === games.length - 1) showFinale(); else selectGame(current + 1);
      }
    });

    /* 游戏 1：Match 3 轮闯关，每轮玩法不同（拖词配对 → 听音选词 → 听音选图） */
    function gameDrag() {
      if (vocab.length < 2) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var ROUNDS = 3, round = 0;
      function nextRound() {
        cheer(20);
        round++;
        if (round >= ROUNDS) {
          stage.innerHTML = doneHtml('All Matched!');
          cheer(40);
        } else {
          setTimeout(renderRound, 700);
        }
      }
      function roundItems() {
        var rotated = vocab.slice(round % vocab.length).concat(vocab.slice(0, round % vocab.length));
        return shuffle(rotated).slice(0, Math.min(4, vocab.length));
      }
      function head(title, tip) {
        return '<div class="game-head"><h2>' + title + '</h2>' +
          '<span class="game-round">Round ' + (round + 1) + ' / ' + ROUNDS + '</span></div>' +
          (tip ? '<div class="game-hint-line">' + tip + '</div>' : '');
      }

      /* 第 1 轮：拖单词卡到动物图卡配对 */
      function roundDrag() {
        var items = roundItems(), words = shuffle(items), matched = 0;
        stage.innerHTML = head('Drag the word to the picture', 'Tap a word to hear it') +
          '<div class="drop-grid">' + items.map(function (v) {
            return '<div class="drop-slot" data-slot="' + esc(v.word) + '">' +
              '<div class="drop-pic">' + picHtml(v, 'drop-pic-img') + '</div>' +
              '<div class="drop-target"><span>Drop here</span></div></div>';
          }).join('') + '</div>' +
          '<div class="word-tray">' + words.map(function (v) {
            return '<button class="word-tile" data-word="' + esc(v.word) + '">' + esc(v.word) + '</button>';
          }).join('') + '</div>';
        var selected = null;
        function finishIfDone() { if (matched === items.length) nextRound(); }
        stage.querySelectorAll('.word-tile').forEach(function (tile) {
          var word = tile.getAttribute('data-word');
          tile.addEventListener('click', function () {
            if (tile.classList.contains('placed')) return;
            say(word);
            stage.querySelectorAll('.word-tile').forEach(function (t) { t.classList.remove('selected'); });
            tile.classList.add('selected');
            selected = tile;
          });
          draggable(tile, function () {
            var r = tile.getBoundingClientRect();
            var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            var hit = null;
            stage.querySelectorAll('.drop-slot').forEach(function (slot) {
              if (slot.classList.contains('filled')) return;
              var sr = slot.getBoundingClientRect();
              if (cx >= sr.left && cx <= sr.right && cy >= sr.top && cy <= sr.bottom) hit = slot;
            });
            if (hit && hit.getAttribute('data-slot') === word) place(tile, hit, word);
            else { tile.style.transform = ''; if (hit && F) F.play('wrong'); }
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
          setTimeout(finishIfDone, 400);
        }
      }

      /* 第 2、3 轮共用：听发音，从若干选项中选出正确的（byWord=选单词卡，否则选动物图） */
      function roundListen(byWord) {
        var items = roundItems(), pool = shuffle(items), step = 0, total = items.length;
        var title = byWord ? 'Listen and pick the word' : 'Listen and find the picture';
        var tip = byWord ? 'Listen first, then tap the word' : 'Listen first, then tap the picture';
        function renderStep() {
          if (step >= total) { nextRound(); return; }
          var target = pool[step];
          var opts = shuffle(items).slice(0, Math.min(3, items.length));
          if (opts.indexOf(target) < 0) opts[0] = target;
          opts = shuffle(opts);
          stage.innerHTML = head(title, tip) +
            '<div class="kid-game-ask"><button class="kid-game-play" id="m-listen">' + SPEAKER + ' Listen</button></div>' +
            '<div class="m-opts">' + opts.map(function (o) {
              return '<button class="m-opt' + (byWord ? ' m-opt-word' : '') + '" data-pick="' + esc(o.word) + '">' +
                (byWord ? esc(o.word) : picHtml(o, 'm-opt-pic')) + '</button>';
            }).join('') + '</div>' +
            '<div class="game-progress">' + (step + 1) + ' / ' + total + '</div>';
          document.getElementById('m-listen').addEventListener('click', function () { say(target.word, 0.78); });
          say(target.word, 0.78);
          stage.querySelectorAll('.m-opt').forEach(function (b) {
            b.addEventListener('click', function () {
              if (b.getAttribute('data-pick') === target.word) {
                b.classList.add('correct');
                say(target.word);
                cheer(12);
                step++;
                setTimeout(renderStep, 800);
              } else {
                b.classList.add('wrong');
                if (F) F.play('wrong');
                setTimeout(function () { b.classList.remove('wrong'); }, 500);
              }
            });
          });
        }
        renderStep();
      }

      function renderRound() {
        if (round === 0) roundDrag();
        else if (round === 1) roundListen(true);
        else roundListen(false);
      }
      renderRound();
    }

    /* 游戏 2：撕纸拼图（所有动物图横排摆出，从底下候选单词纸片中选正确的向上拖到对应动物下方，拼合成完整的纸） */
    function gameTear() {
      var items = shuffle(vocab).slice(0, Math.min(4, vocab.length));
      if (!items.length) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var words = shuffle(items);

      stage.innerHTML =
        '<div class="game-head"><h2>Put the torn paper back together</h2>' +
        '<button class="game-play-mini" id="tear-hint">' + SPEAKER + ' Hint</button></div>' +
        '<div class="pz-row" id="pz-row">' +
        items.map(function (v) {
          return '<div class="pz-board" data-word="' + esc(v.word) + '">' +
            '<div class="pz-top"><div class="pz-pic">' + picHtml(v, 'pz-pic-img') + '</div></div>' +
            '</div>';
        }).join('') +
        '</div>' +
        '<div class="pz-tray" id="pz-tray">' +
        words.map(function (c) {
          return '<button class="pz-word-piece" data-word="' + esc(c.word) + '">' + esc(c.word) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="game-progress" id="pz-progress">0 / ' + items.length + '</div>';
      document.getElementById('tear-hint').addEventListener('click', function () {
        var todo = stage.querySelectorAll('.pz-board:not(.assembled)');
        if (todo.length) say(todo[0].getAttribute('data-word'));
      });

      var placed = 0;
      var progress = document.getElementById('pz-progress');

      stage.querySelectorAll('.pz-tray .pz-word-piece').forEach(function (piece) {
        var word = piece.getAttribute('data-word');
        piece.addEventListener('pointerdown', function () { say(word); });
        draggable(piece, function (dx, dy) {
          var pr = piece.getBoundingClientRect();
          var cx = pr.left + pr.width / 2, cy = pr.top + pr.height / 2;
          var hit = null;
          stage.querySelectorAll('.pz-board:not(.assembled)').forEach(function (board) {
            var br = board.getBoundingClientRect();
            // 动物图块下半区（撕裂线以下）作为透明放置区
            if (cx >= br.left && cx <= br.right && cy >= br.top + br.height * 0.55 && cy <= br.bottom + 30) hit = board;
          });
          if (hit && hit.getAttribute('data-word') === word) {
            piece.style.transform = '';
            piece.classList.add('used');
            // 共享同一条锯齿撕裂线的下半纸片，与上半严丝合缝拼成完整的一张纸
            var bottom = document.createElement('div');
            bottom.className = 'pz-bottom';
            bottom.innerHTML = '<div class="pz-word">' + esc(word) + '</div>';
            hit.appendChild(bottom);
            hit.classList.add('assembled');
            placed++;
            progress.textContent = placed + ' / ' + items.length;
            say(word);
            cheer(16);
            if (placed === items.length) {
              setTimeout(function () {
                stage.innerHTML = doneHtml('All Pieces Joined!');
                cheer(40);
              }, 1200);
            }
          } else {
            piece.style.transform = '';
            if (hit && F) F.play('wrong');
          }
        });
      });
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

    /* 游戏 5：拼单词（听发音，把打乱的字母块依次拖进字母槽，拼出单词） */
    function gameWord() {
      var items = shuffle(vocab).filter(function (v) { return /^[a-z]+$/i.test(v.word) && v.word.length <= 7; }).slice(0, 3);
      if (!items.length) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var pool = shuffle(items), round = 0;
      function renderRound() {
        if (round >= pool.length) {
          stage.innerHTML = doneHtml('Great Spelling!');
          cheer(40);
          return;
        }
        var v = pool[round];
        var letters = v.word.toLowerCase().split('');
        var scrambled = shuffle(letters);
        var filled = 0;
        stage.innerHTML =
          '<div class="game-head"><h2>Build the word</h2>' +
          '<button class="game-play-mini" id="word-say">' + SPEAKER + ' Listen</button></div>' +
          '<div class="word-pic-wrap">' + picHtml(v, 'word-pic') + '</div>' +
          '<div class="word-line" id="word-line">' + letters.map(function () {
            return '<span class="spell-slot"></span>';
          }).join('') + '</div>' +
          '<div class="word-letters">' + scrambled.map(function (ch, i) {
            return '<button class="spell-tile" data-letter="' + esc(ch) + '" data-i="' + i + '">' + esc(ch) + '</button>';
          }).join('') + '</div>' +
          '<div class="game-progress">' + (round + 1) + ' / ' + pool.length + '</div>';
        document.getElementById('word-say').addEventListener('click', function () { say(v.word, 0.76); });
        var slots = stage.querySelectorAll('.spell-slot');
        stage.querySelectorAll('.spell-tile').forEach(function (tile) {
          draggable(tile, function (dx, dy) {
            var tr = tile.getBoundingClientRect();
            var cx = tr.left + tr.width / 2, cy = tr.top + tr.height / 2;
            var target = letters[filled];
            var hit = null;
            slots.forEach(function (sl) {
              if (sl.classList.contains('filled')) return;
              var sr = sl.getBoundingClientRect();
              if (cx >= sr.left && cx <= sr.right && cy >= sr.top && cy <= sr.bottom) hit = sl;
            });
            if (hit && tile.getAttribute('data-letter') === target) {
              tile.style.transform = '';
              tile.classList.add('used');
              hit.textContent = target;
              hit.classList.add('filled');
              filled++;
              say(target);
              cheer(5);
              if (filled === letters.length) {
                setTimeout(function () { say(v.word, 0.76); cheer(20); }, 350);
                round++;
                setTimeout(renderRound, 1400);
              }
            } else {
              tile.style.transform = '';
              if (hit && F) F.play('wrong');
            }
          });
        });
      }
      renderRound();
    }

    /* 游戏 6：拼句子（听整句，把打乱的词块依次拖进句子槽，拼出本课真实句型） */
    function gameBuild() {
      var sents = (lesson.sentences || []).filter(function (s) {
        return s.en && s.en.indexOf('—') < 0 && s.en.split(/\s+/).length >= 2 && s.en.split(/\s+/).length <= 5;
      });
      if (!sents.length) {
        sents = shuffle(vocab).slice(0, 3).map(function (v) {
          return { en: "It's a " + v.word + '.', zh: v.zh };
        });
      }
      if (!sents.length) { stage.innerHTML = doneHtml('Well Done!'); return; }
      var pool = shuffle(sents).slice(0, 3), round = 0;
      function renderRound() {
        if (round >= pool.length) {
          stage.innerHTML = doneHtml('Great Sentences!');
          cheer(40);
          return;
        }
        var s = pool[round];
        var tokens = s.en.replace(/[.!?]$/, '').split(/\s+/);
        var scrambled = shuffle(tokens);
        var filled = 0;
        stage.innerHTML =
          '<div class="game-head"><h2>Build the sentence</h2>' +
          '<button class="game-play-mini" id="build-say">' + SPEAKER + ' Listen</button></div>' +
          '<div class="build-context">' + esc(s.zh) + '</div>' +
          '<div class="build-line" id="build-line">' + tokens.map(function () {
            return '<span class="build-slot"></span>';
          }).join('') + '</div>' +
          '<div class="build-tray">' + scrambled.map(function (t, i) {
            return '<button class="build-token" data-token="' + esc(t) + '" data-i="' + i + '">' + esc(t) + '</button>';
          }).join('') + '</div>' +
          '<div class="game-progress">' + (round + 1) + ' / ' + pool.length + '</div>';
        document.getElementById('build-say').addEventListener('click', function () { say(s.en, 0.76); });
        var slots = stage.querySelectorAll('.build-slot');
        stage.querySelectorAll('.build-token').forEach(function (tok) {
          draggable(tok, function (dx, dy) {
            var tr = tok.getBoundingClientRect();
            var cx = tr.left + tr.width / 2, cy = tr.top + tr.height / 2;
            var target = tokens[filled];
            var hit = null;
            slots.forEach(function (sl, i) {
              if (sl.classList.contains('filled')) return;
              var sr = sl.getBoundingClientRect();
              if (cx >= sr.left && cx <= sr.right && cy >= sr.top && cy <= sr.bottom) hit = sl;
            });
            if (hit && tok.getAttribute('data-token') === target) {
              tok.style.transform = '';
              tok.classList.add('used');
              hit.textContent = target;
              hit.classList.add('filled');
              filled++;
              say(target);
              cheer(6);
              if (filled === tokens.length) {
                setTimeout(function () { say(s.en, 0.76); cheer(20); }, 350);
                round++;
                setTimeout(renderRound, 1500);
              }
            } else {
              tok.style.transform = '';
              if (hit && F) F.play('wrong');
            }
          });
        });
      }
      renderRound();
    }

    map = { drag: gameDrag, tear: gameTear, memory: gameMemory, listen: gameListen, word: gameWord, build: gameBuild };
    bar.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-game]');
      if (!tab) return;
      var i = games.map(function (g) { return g.key; }).indexOf(tab.getAttribute('data-game'));
      if (i >= 0) selectGame(i);
    });
    selectGame(0);
  }
})();
