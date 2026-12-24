(function () {
  'use strict';

  var EMOJI = {
    'and': '➕', 'angry': '😠', 'animal station': '🐾', 'apple': '🍎', 'apples': '🍎',
    'arms': '💪', 'baby': '👶', 'bag': '🎒', 'ball': '⚽', 'banana': '🍌', 'bear': '🐻',
    'bathroom': '🛁', 'bed': '🛏️', 'bedroom': '🛌', 'behind': '↩️', 'big': '🐘',
    'bike': '🚲', 'bird': '🐦', 'blocks': '🧱', 'boots': '🥾', 'box': '📦',
    'boy': '👦', 'bread': '🍞', 'breakfast': '🥞', 'bridge': '🌉', 'brother': '👦',
    'brown': '🟤', 'brush my teeth': '🪥', 'bus': '🚌', 'by': '🚗', 'car': '🚗',
    'cars': '🚗', 'cat': '🐱', 'chair': '🪑', 'clap': '👏', 'cloud': '☁️',
    'cloudy': '☁️', 'coat': '🧥', 'cold': '🥶', 'colour station': '🎨', 'cow': '🐄',
    'dad': '👨', 'dog': '🐶', 'doll': '👧', "don't": '🙅', "don't like": '🙅',
    'door': '🚪', 'dress': '👗', 'drinking': '🥤', 'duck': '🦆', 'ears': '👂',
    'eat': '🍽️', 'eating': '😋', 'egg': '🥚', 'eight': '8️⃣', 'eyes': '👀',
    'face': '😊', 'fast': '🐇', 'feelings': '💛', 'feet': '🦶', 'first': '1️⃣',
    'fish': '🐟', 'five': '5️⃣', 'flower': '🌸', 'flowers': '💐', 'fly': '🕊️',
    'food': '🍱', 'forest': '🌲', 'four': '4️⃣', 'fruit': '🍓', 'get dressed': '👕',
    'girl': '👧', 'go': '🏃', 'grass': '🌿', 'green': '🟢', 'green / red': '🚦',
    'hands': '🙌', 'happy': '😄', 'hat': '🧢', 'have': '🤲', 'head': '🙂',
    'hello': '👋', 'hot': '🥵', 'house': '🏠', 'how are you': '🤗', 'how many': '🔢',
    'i see': '👀', 'in': '📥', 'is it': '❓', 'jump': '🦘', 'jumping': '🦘',
    'kitchen': '🍳', 'leaf': '🍃', 'legs': '🦵', "let's": '👉', 'like': '👍',
    'lives': '🏡', 'milk': '🥛', 'moo': '🐄', 'moon': '🌙', 'mouth': '👄',
    'mum': '👩', 'my': '🙋', 'my day': '🌅', 'nature': '🌳', 'next to': '↔️',
    'night': '🌃', 'nine': '9️⃣', 'no': '❌', 'nose': '👃', 'number station': '🔢',
    'ok': '👌', 'on': '📤', 'one': '1️⃣', 'orange': '🍊', 'pear': '🍐',
    'pears': '🍐', 'photo': '📷', 'picnic': '🧺', 'picture': '🖼️', 'pig': '🐷',
    'pink': '🩷', 'plane': '✈️', 'put on': '👕', 'rabbit': '🐰', 'rainy': '🌧️',
    'red': '🔴', 'rice': '🍚', 'room': '🚪', 'run': '🏃', 'sad': '😢',
    'see': '👀', 'seven': '7️⃣', 'shirt': '👕', 'shoes': '👟', 'shoulders': '🤷',
    'show time': '🎭', 'simon says': '🎯', 'sister': '👧', 'six': '6️⃣',
    'sleep': '😴', 'sleeping': '💤', 'slow': '🐢', 'small': '🐭', 'socks': '🧦',
    'star': '⭐', 'station': '🚏', 'stop': '🛑', 'story': '📖', 'sun': '☀️',
    'sunny': '☀️', 'swim': '🏊', 'table': '🪑', 'take off': '🧥', 'teddy': '🧸',
    'teeth': '🦷', 'ten': '🔟', 'thank you': '🙏', 'the end': '🏁', 'then': '➡️',
    'things': '🧩', 'this is': '👉', 'three': '3️⃣', 'ticket': '🎫', 'tired': '🥱',
    'touch': '👆', 'train': '🚂', 'tree': '🌳', 'turn': '🔄', 'turn around': '🔄',
    'turtle': '🐢', 'two': '2️⃣', 'under': '📥', 'wake up': '⏰', 'walk': '🚶',
    'wash': '🧼', 'washing': '🫧', 'weather': '🌤️', 'well done': '🌟', "where's": '🔍',
    'white': '⚪', "who's this": '❔', 'window': '🪟', 'windy': '🌬️',
    'yes': '✅', 'yum': '😋'
  };

  var MONTH_EMOJI = {
    m1: '🐾', m2: '🧸', m3: '🤸', m4: '🍎', m5: '😊', m6: '☀️',
    m7: '🏠', m8: '🌅', m9: '🚌', m10: '🌳', m11: '📖', m12: '🎉'
  };

  var CONFETTI_COLORS = ['#f2724c', '#f9b84a', '#2aa89b', '#6b7cf6', '#e06c9f', '#54a96b'];
  var audioCtx = null;
  var muted = false;
  try { muted = localStorage.getItem('kids-learning-muted') === '1'; } catch (e) {}

  function emojiFor(word) {
    if (!word) return '✨';
    var key = String(word).trim().toLowerCase();
    if (EMOJI[key]) return EMOJI[key];
    var parts = key.split(/\s+/);
    for (var i = parts.length - 1; i >= 0; i--) {
      if (EMOJI[parts[i]]) return EMOJI[parts[i]];
    }
    return '🔤';
  }

  function monthEmoji(categoryId) {
    return MONTH_EMOJI[categoryId] || '⭐';
  }

  function getAudio() {
    if (muted) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      try { audioCtx = new AC(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function tone(ctx, freq, start, duration, type, volume) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function play(kind) {
    var ctx = getAudio();
    if (!ctx) return;
    var t = ctx.currentTime;
    if (kind === 'tap') {
      tone(ctx, 660, t, 0.08, 'sine', 0.1);
    } else if (kind === 'flip') {
      tone(ctx, 520, t, 0.09, 'triangle', 0.11);
      tone(ctx, 780, t + 0.06, 0.11, 'triangle', 0.11);
    } else if (kind === 'correct') {
      tone(ctx, 523.25, t, 0.12, 'sine', 0.14);
      tone(ctx, 659.25, t + 0.1, 0.12, 'sine', 0.14);
      tone(ctx, 783.99, t + 0.2, 0.24, 'sine', 0.16);
    } else if (kind === 'wrong') {
      tone(ctx, 320, t, 0.16, 'sine', 0.1);
      tone(ctx, 260, t + 0.12, 0.22, 'sine', 0.09);
    } else if (kind === 'done' || kind === 'cheer') {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (f, i) { tone(ctx, f, t + i * 0.1, 0.22, 'triangle', 0.14); });
    }
  }

  function confetti(count) {
    var box = document.getElementById('fun-confetti');
    if (!box) {
      box = document.createElement('div');
      box.id = 'fun-confetti';
      box.className = 'fun-confetti';
      document.body.appendChild(box);
    }
    var n = count || 28;
    for (var i = 0; i < n; i++) {
      var bit = document.createElement('span');
      bit.className = 'fun-confetti-bit';
      bit.style.left = (Math.random() * 100) + '%';
      bit.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      bit.style.animationDelay = (Math.random() * 0.35) + 's';
      bit.style.animationDuration = (1.2 + Math.random() * 0.9) + 's';
      var size = 7 + Math.random() * 7;
      bit.style.width = size + 'px';
      bit.style.height = (size * (0.6 + Math.random() * 0.7)) + 'px';
      if (i % 3 === 0) bit.style.borderRadius = '50%';
      box.appendChild(bit);
      (function (el) {
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
      })(bit);
    }
  }

  function mascot(mood) {
    var eye = mood === 'happy'
      ? '<path d="M28 42 q5 -6 10 0 M62 42 q5 -6 10 0" stroke="#3a3028" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : '<circle cx="33" cy="42" r="4.5" fill="#3a3028"/><circle cx="67" cy="42" r="4.5" fill="#3a3028"/><circle cx="34.5" cy="40.5" r="1.6" fill="#fff"/><circle cx="68.5" cy="40.5" r="1.6" fill="#fff"/>';
    return '<svg class="fun-mascot" viewBox="0 0 100 100" aria-hidden="true">' +
      '<ellipse cx="50" cy="90" rx="26" ry="5" fill="rgba(61,44,30,.12)"/>' +
      '<path d="M22 34 L14 12 L36 24 Z" fill="#f49a6a"/>' +
      '<path d="M78 34 L86 12 L64 24 Z" fill="#f49a6a"/>' +
      '<circle cx="50" cy="52" r="34" fill="#f9b27a"/>' +
      '<ellipse cx="50" cy="62" rx="20" ry="16" fill="#fff3e6"/>' +
      '<circle cx="26" cy="60" r="6" fill="#f68668" opacity=".55"/>' +
      '<circle cx="74" cy="60" r="6" fill="#f68668" opacity=".55"/>' +
      eye +
      '<path d="M44 58 q6 7 12 0" stroke="#3a3028" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<polygon points="47,54 53,54 50,58" fill="#e8794b"/>' +
      '</svg>';
  }

  var SPK_ON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  var SPK_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  function soundToggle() {
    return '<button type="button" class="fun-sound-btn" id="fun-sound-btn" title="Sound">' + (muted ? SPK_OFF : SPK_ON) + '</button>';
  }

  function init() {
    var btn = document.getElementById('fun-sound-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        muted = !muted;
        try { localStorage.setItem('kids-learning-muted', muted ? '1' : '0'); } catch (e) {}
        btn.innerHTML = muted ? SPK_OFF : SPK_ON;
        if (!muted) play('tap');
      });
    }
  }

  var COLORS = {
    'brown': '#8B5A2B', 'white': '#FFFFFF', 'red': '#E5484D', 'green': '#3FA96A',
    'pink': '#F28CB1', 'blue': '#3B82F6', 'yellow': '#F5C242', 'black': '#2E2A26',
    'purple': '#8B5CF6', 'grey': '#9CA3AF', 'gray': '#9CA3AF', 'orange': '#F08A24'
  };

  function colorOf(word, zh) {
    var key = String(word || '').trim().toLowerCase();
    if (!COLORS[key]) return null;
    // 只有当中文释义为「X色」时才是颜色词，避免把 orange（橙子）等水果误判为颜色
    if (zh && !/色$/.test(String(zh).trim())) return null;
    return COLORS[key];
  }

  window.Fun = {
    colorOf: colorOf,
    emojiFor: emojiFor,
    monthEmoji: monthEmoji,
    play: play,
    confetti: confetti,
    mascot: mascot,
    soundToggle: soundToggle,
    init: init,
    isMuted: function () { return muted; }
  };
})();
