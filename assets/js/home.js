(function () {
  'use strict';
  var L = window.Learn;
  var U = window.UI;
  var esc = L.escapeHtml;

  document.getElementById('header').innerHTML = U.renderHeader('home');
  document.getElementById('footer').innerHTML = U.renderFooter();
  document.getElementById('hero-desc').textContent = L.config.description;
  document.getElementById('hero-mascot').innerHTML = window.Fun ? window.Fun.mascot('happy') : '';
  if (window.Fun) window.Fun.init();

  L.loadAllSubjects().then(function () {
    var cfg = L.config;
    var lessons = L.allLessons();
    var totalClasses = 0, done = 0;
    lessons.forEach(function (x) {
      var l = x.lesson;
      var n = l.isWeek ? (l.classCount || 4) : 1;
      totalClasses += n;
      for (var i = 1; i <= n; i++) {
        if (l.isWeek ? L.isDone(x.subject, l.id + '-l' + i) : L.isDone(x.subject, l.id)) done++;
      }
    });

    document.getElementById('stat-subjects').innerHTML = cfg.subjects.length + '<small>门</small>';
    document.getElementById('stat-lessons').innerHTML = lessons.length + '<small>周</small>';
    document.getElementById('stat-done').innerHTML = done + '<small>节</small>';
    document.getElementById('stat-bar').style.width = (totalClasses ? Math.round(done / totalClasses * 100) : 0) + '%';

    document.getElementById('subject-grid').innerHTML = cfg.subjects.map(function (s) {
      var list = (L.subjects[s.id] && L.subjects[s.id].lessons) || [];
      var count = list.reduce(function (sum, l) { return sum + (l.isWeek ? (l.classCount || 4) : 1); }, 0);
      var href = s.planned ? '#' : 'subject.html?subject=' + encodeURIComponent(s.id);
      return '<a class="subject-card' + (s.planned ? ' planned' : '') + '" href="' + href + '">' +
        '<div class="subject-icon" style="background:' + esc(s.accent) + '">' + esc(s.icon) + '</div>' +
        '<h3>' + esc(s.name) + '<small>' + esc(s.en) + '</small></h3>' +
        '<p>' + esc(s.desc) + '</p>' +
        '<div class="lesson-foot">' +
        (s.planned ? '<span class="tag">即将上线</span>' :
          '<span class="tag tag-active">' + list.length + ' 周 · ' + count + ' 节</span><span class="section-link">进入学习 →</span>') +
        '</div></a>';
    }).join('');

    var featured = lessons.filter(function (x) { return x.lesson.featured; })
      .concat(lessons.filter(function (x) { return !x.lesson.featured; }))
      .slice(0, 4);

    document.getElementById('featured-grid').innerHTML = featured.map(function (x) {
      return U.lessonCard(x.subject, x.lesson);
    }).join('');
  }).catch(function (err) {
    document.getElementById('featured-grid').innerHTML = '<div class="empty">' + esc(err.message) + '</div>';
  });
})();
