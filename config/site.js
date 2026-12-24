window.SITE_CONFIG = (function () {
  function monthFiles(subject, year) {
    var list = [];
    for (var m = 1; m <= 12; m++) {
      list.push({
        year: year,
        month: m,
        path: 'subjects/' + subject + '/' + year + '/' + (m < 10 ? '0' + m : m) + '.json'
      });
    }
    return list;
  }

  function weekFiles(subject, year) {
    var list = [];
    for (var m = 1; m <= 12; m++) {
      for (var w = 1; w <= 4; w++) {
        list.push({
          year: year,
          month: m,
          week: w,
          path: 'subjects/' + subject + '/' + year + '/' + (m < 10 ? '0' + m : m) + '-w' + w + '.json'
        });
      }
    }
    return list;
  }

  return {
    title: '小小学习营',
    subtitle: '儿子的专属教学资料库',
    description: '2027 全年英语启蒙 · 12 个主题月、48 个教学周，支持点读发音、单词卡、小测验与进度记录。',
    subjects: [
      {
        id: 'english',
        name: '英语',
        en: 'English',
        icon: 'Aa',
        desc: '12 个主题月、48 周：从词块短句到看图讲故事，含绘本儿歌与课后练习',
        accent: '#f2724c',
        data: weekFiles('english', 2027)
      },
      {
        id: 'math',
        name: '数学',
        en: 'Math',
        icon: '123',
        desc: '数感、计算与几何思维，素材筹备中',
        accent: '#4b8bf4',
        planned: true
      },
      {
        id: 'chinese',
        name: '语文',
        en: 'Chinese',
        icon: '文',
        desc: '识字、拼音、阅读与表达，素材筹备中',
        accent: '#46a870',
        planned: true
      }
    ]
  };
})();
