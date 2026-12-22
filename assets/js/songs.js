(function () {
  'use strict';

  var FREQ = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99
  };

  var SONGS = {
    'hello': {
      title: 'Hello Song',
      zh: '你好歌',
      icon: '👋',
      tempo: 116,
      notes: [
        ['C4', 1], ['E4', 1], ['G4', 1], ['E4', 1], ['C4', 1], ['G4', 2],
        ['C4', 1], ['E4', 1], ['G4', 1], ['E4', 1], ['D4', 1], ['C4', 2]
      ],
      lyrics: ['Hello, hello, hello!', 'Hello, hello, hello!', 'Let\'s sing and play together!']
    },
    'old-macdonald': {
      title: 'Old MacDonald Had a Farm',
      zh: '老麦克唐纳有个农场',
      icon: '🚜',
      tempo: 128,
      notes: [
        ['C4', 1], ['C4', 1], ['C4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
        ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2],
        ['C4', 1], ['C4', 1], ['C4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
        ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2]
      ],
      lyrics: [
        'Old MacDonald had a farm, E-I-E-I-O!',
        'And on his farm he had a cat, E-I-E-I-O!',
        'With a meow meow here and a meow meow there!',
        'Old MacDonald had a farm, E-I-E-I-O!'
      ]
    },
    'twinkle': {
      title: 'Twinkle Twinkle Little Star',
      zh: '一闪一闪小星星',
      icon: '⭐',
      tempo: 112,
      notes: [
        ['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
        ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2],
        ['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2]
      ],
      lyrics: ['Twinkle, twinkle, little star,', 'How I wonder what you are!']
    },
    'if-youre-happy': {
      title: "If You're Happy and You Know It",
      zh: '如果感到幸福你就拍拍手',
      icon: '😄',
      tempo: 132,
      notes: [
        ['C4', 1], ['C4', 1], ['C4', 1], ['D4', 1], ['E4', 1], ['E4', 1], ['E4', 1],
        ['E4', 1], ['F4', 1], ['G4', 1.5], ['G4', 0.5], ['E4', 1], ['C4', 1], ['C4', 2]
      ],
      lyrics: ["If you're happy and you know it, clap your hands!", 'Clap, clap!']
    }
  };

  var ctx = null;
  var activeNodes = [];

  function audio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }

  function stop() {
    activeNodes.forEach(function (n) { try { n.stop(); } catch (e) {} });
    activeNodes = [];
  }

  function note(ctx, freq, start, duration) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
    gain.gain.setValueAtTime(0.14, start + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
    activeNodes.push(osc);
  }

  function play(id, onEnd) {
    var song = SONGS[id];
    var ac = audio();
    if (!song || !ac) return false;
    stop();
    var beat = 60 / song.tempo;
    var t = ac.currentTime + 0.05;
    song.notes.forEach(function (n) {
      var f = FREQ[n[0]];
      if (f) note(ac, f, t, n[1] * beat * 0.9);
      t += n[1] * beat;
    });
    if (onEnd) setTimeout(onEnd, (t - ac.currentTime) * 1000);
    return true;
  }

  function render(id) {
    var song = SONGS[id];
    if (!song) return '';
    return '<div class="class-song" data-song="' + id + '">' +
      '<div class="class-song-head"><button class="class-song-play" data-play-song="' + id + '">▶ 播放儿歌</button>' +
      '<div><strong>' + song.icon + ' ' + song.title + '</strong><span>' + song.zh + '</span></div></div>' +
      '<div class="class-song-lyrics">' + song.lyrics.map(function (l) {
        return '<div>' + l.replace(/'/g, '&#39;') + '</div>';
      }).join('') + '</div></div>';
  }

  function bind(box) {
    box.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-play-song]');
      if (!btn) return;
      var id = btn.getAttribute('data-play-song');
      var card = btn.closest('.class-song');
      if (btn.getAttribute('data-playing') === '1') {
        stop();
        btn.setAttribute('data-playing', '0');
        btn.textContent = '▶ 播放儿歌';
        if (card) card.classList.remove('playing');
        return;
      }
      box.querySelectorAll('[data-play-song]').forEach(function (b) {
        b.setAttribute('data-playing', '0');
        b.textContent = '▶ 播放儿歌';
      });
      box.querySelectorAll('.class-song').forEach(function (c) { c.classList.remove('playing'); });
      if (play(id, function () {
        btn.setAttribute('data-playing', '0');
        btn.textContent = '▶ 播放儿歌';
        if (card) card.classList.remove('playing');
      })) {
        btn.setAttribute('data-playing', '1');
        btn.textContent = '⏹ 停止';
        if (card) card.classList.add('playing');
      }
    });
  }

  window.Songs = {
    list: SONGS,
    play: play,
    stop: stop,
    render: render,
    bind: bind
  };
})();
