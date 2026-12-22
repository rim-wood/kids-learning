(function () {
  'use strict';

  var STORAGE_KEY = 'kids-learning-progress-v1';
  var registry = {};
  var loaders = {};
  var voice = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (loaders[src]) return loaders[src];
      loaders[src] = new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.src = src;
        s.onload = res;
        s.onerror = function () { rej(new Error('无法加载 ' + src)); };
        document.head.appendChild(s);
      }).then(resolve, reject);
    });
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQuery() {
    var out = {};
    location.search.replace(/^\?/, '').split('&').forEach(function (part) {
      if (!part) return;
      var kv = part.split('=');
      out[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    });
    return out;
  }

  function getProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { done: {} };
    } catch (e) {
      return { done: {} };
    }
  }

  function saveProgress(p) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function isDone(subjectId, lessonId) {
    return !!getProgress().done[subjectId + '/' + lessonId];
  }

  function toggleDone(subjectId, lessonId) {
    var p = getProgress();
    var key = subjectId + '/' + lessonId;
    if (p.done[key]) delete p.done[key];
    else p.done[key] = Date.now();
    saveProgress(p);
    return !!p.done[key];
  }

  function setDone(subjectId, lessonId, value) {
    var p = getProgress();
    var key = subjectId + '/' + lessonId;
    if (value) p.done[key] = Date.now();
    else delete p.done[key];
    saveProgress(p);
  }

  function doneCount() {
    return Object.keys(getProgress().done).length;
  }

  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    voice = voices.filter(function (v) { return /^en[-_]/i.test(v.lang); })
      .sort(function (a, b) {
        return (/en-US/i.test(a.lang) ? 0 : 1) - (/en-US/i.test(b.lang) ? 0 : 1);
      })[0] || voices[0] || null;
    return voice;
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = pickVoice;
    pickVoice();
  }

  function speak(text, rate, onStart, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd(false);
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US';
      u.rate = rate || 0.85;
      u.pitch = 1.05;
      var v = voice || pickVoice();
      if (v) u.voice = v;
      u.onstart = function () { if (onStart) onStart(); };
      u.onend = function () { if (onEnd) onEnd(true); };
      u.onerror = function () { if (onEnd) onEnd(false); };
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      if (onEnd) onEnd(false);
      return false;
    }
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  window.registerSubject = function (id, data) {
    registry[id] = data;
  };

  window.Learn = {
    config: window.SITE_CONFIG,
    subjects: registry,
    loadSubject: function (id) {
      if (registry[id]) return Promise.resolve(registry[id]);
      var item = (window.SITE_CONFIG.subjects || []).filter(function (s) { return s.id === id; })[0];
      if (!item || !item.data) return Promise.reject(new Error('未知学科: ' + id));
      return loadScript(item.data).then(function () { return registry[id]; });
    },
    loadAllSubjects: function () {
      return Promise.all((window.SITE_CONFIG.subjects || [])
        .filter(function (s) { return !s.planned && s.data; })
        .map(function (s) { return window.Learn.loadSubject(s.id); }));
    },
    getSubjectMeta: function (id) {
      return (window.SITE_CONFIG.subjects || []).filter(function (s) { return s.id === id; })[0] || null;
    },
    allLessons: function () {
      var list = [];
      Object.keys(registry).forEach(function (sid) {
        (registry[sid].lessons || []).forEach(function (l) {
          list.push({ subject: sid, lesson: l });
        });
      });
      return list;
    },
    findLesson: function (subjectId, lessonId) {
      var data = registry[subjectId];
      if (!data) return null;
      return (data.lessons || []).filter(function (l) { return l.id === lessonId; })[0] || null;
    },
    getCategory: function (subjectId, categoryId) {
      var data = registry[subjectId];
      if (!data) return null;
      return (data.categories || []).filter(function (c) { return c.id === categoryId; })[0] || null;
    },
    escapeHtml: escapeHtml,
    getQuery: getQuery,
    getProgress: getProgress,
    isDone: isDone,
    toggleDone: toggleDone,
    setDone: setDone,
    doneCount: doneCount,
    speak: speak,
    stopSpeaking: stopSpeaking
  };
})();
