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

  function loadJson(src) {
    if (loaders[src]) return loaders[src];
    loaders[src] = fetch(src).then(function (res) {
      if (!res.ok) throw new Error('无法加载 ' + src + ' (' + res.status + ')');
      return res.json();
    }).catch(function (err) {
      delete loaders[src];
      throw err;
    });
    return loaders[src];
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
      var spec = item && item.data;
      if (!spec) return Promise.reject(new Error('未知学科: ' + id));
      var parts = Array.isArray(spec) ? spec : [spec];
      return Promise.all(parts.map(function (part) {
        var src = typeof part === 'string' ? part : part.path;
        var year = typeof part === 'string' ? null : part.year;
        var month = typeof part === 'string' ? null : part.month;
        if (/\.json(\?.*)?$/i.test(src)) {
          return loadJson(src).then(function (data) {
            return {
              data: data,
              year: year != null ? year : data.year,
              month: month != null ? month : data.month
            };
          });
        }
        return loadScript(src).then(function () { return { data: registry[id], year: year, month: month }; });
      })).then(function (loaded) {
        var merged = {
          name: item.name,
          en: item.en,
          description: item.description || item.desc || '',
          categories: [],
          lessons: []
        };
        loaded.forEach(function (entry) {
          if (!entry.data) return;
          var cats = entry.data.categories || (entry.data.category ? [entry.data.category] : []);
          cats.forEach(function (c) {
            if (!merged.categories.some(function (x) { return x.id === c.id; })) {
              merged.categories.push(c);
            }
          });
          // 周课堂文件：每周作为一个课程单元，进入新课堂家长页
          if (entry.data.classes && entry.data.classes.length) {
            var wk = entry.data;
            var classes = wk.classes || [];
            var vocab = [], seen = {};
            classes.forEach(function (c) {
              (c.vocab || []).forEach(function (v) {
                if (!seen[v.word]) { seen[v.word] = 1; vocab.push(v); }
              });
            });
            var wid = (entry.year || wk.year) + '-' +
              (entry.month < 10 ? '0' + entry.month : entry.month) + '-w' + (entry.week || wk.week);
            merged.lessons.push({
              id: wid,
              isWeek: true,
              title: wk.title,
              enTitle: classes[0] && classes[0].enTitle,
              category: wk.category && wk.category.id,
              summary: wk.weekGoal || '',
              year: entry.year != null ? entry.year : wk.year,
              month: entry.month != null ? entry.month : wk.month,
              week: entry.week != null ? entry.week : wk.week,
              classCount: classes.length,
              minutes: 20,
              vocab: vocab,
              sentences: classes[0] ? classes[0].sentences : []
            });
            return;
          }
          (entry.data.lessons || []).forEach(function (l) {
            var copy = {};
            Object.keys(l).forEach(function (k) { copy[k] = l[k]; });
            if (entry.year != null) copy.year = entry.year;
            if (entry.month != null) copy.month = entry.month;
            merged.lessons.push(copy);
          });
        });
        if (!merged.lessons.length) throw new Error('无法加载学科: ' + id);
        registry[id] = merged;
        return merged;
      });
    },
    getYears: function (id) {
      var item = this.getSubjectMeta(id);
      var spec = item && item.data;
      if (!spec) return [];
      var years = (Array.isArray(spec) ? spec : [spec])
        .map(function (p) { return typeof p === 'string' ? null : p.year; })
        .filter(function (y) { return y != null; });
      return years.filter(function (y, i) { return years.indexOf(y) === i; });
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
    normalizeWeek: function (weekId, classId) {
      var w = String(weekId || '').replace(/-l\d+$/, '');
      if (!/^\d{4}-\d{2}-w\d+$/.test(w)) {
        var m = String(classId || '').match(/^(\d{4}-\d{2}-w\d+)/);
        w = m ? m[1] : '2027-01-w1';
      }
      return w;
    },
    weekPath: function (subject, weekId, classId) {
      var w = window.Learn.normalizeWeek(weekId, classId);
      return 'subjects/' + subject + '/' + w.slice(0, 4) + '/' + w.slice(5) + '.json';
    },
    getProgress: getProgress,
    isDone: isDone,
    toggleDone: toggleDone,
    setDone: setDone,
    doneCount: doneCount,
    speak: speak,
    stopSpeaking: stopSpeaking
  };
})();
