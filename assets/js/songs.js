(function () {
  'use strict';

  /* 官方原版儿歌：歌词来自 Super Simple Songs 官方歌曲页；站内无版权音频，仅做文字推荐 */
  var SONGS = {
    'hello': {
      title: 'Hello!',
      zh: '你好歌 · Super Simple Songs',
      icon: '👋',
      keyword: 'Super Simple Songs Hello 儿歌',
      lyrics: [
        'Hello, hello, hello, how are you?',
        'Hello, hello, hello, how are you?',
        'I’m good. I’m great! I’m wonderful!',
        'I’m tired. I’m hungry. I’m not so good.'
      ]
    },
    'old-macdonald': {
      title: 'Old MacDonald Had a Farm',
      zh: '老麦克唐纳有个农场 · Super Simple Songs',
      icon: '🚜',
      keyword: 'Super Simple Songs Old MacDonald Had a Farm',
      lyrics: [
        'Old MacDonald had a farm. E-I-E-I-O.',
        'And on that farm he had a pig. E-I-E-I-O.',
        'With an oink oink here, and an oink oink there.',
        'Here an oink, there an oink, everywhere an oink oink.',
        'Old MacDonald had a farm. E-I-E-I-O.'
      ]
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(id) {
    var song = SONGS[id];
    if (!song) return '';
    return '<div class="class-song" data-song="' + esc(id) + '">' +
      '<div class="class-song-head"><div><strong>' + song.icon + ' ' + esc(song.title) + '</strong>' +
      '<span>' + esc(song.zh) + '</span></div></div>' +
      '<div class="class-song-lyrics">' + song.lyrics.map(function (l) {
        return '<div>' + esc(l) + '</div>';
      }).join('') + '</div>' +
      '<div class="class-song-tip">💡 听原版：在 B站 / QQ音乐 / 网易云音乐 搜索「' + esc(song.keyword) + '」' +
      '（歌词来源：Super Simple Songs 官方）</div>' +
      '</div>';
  }

  function bind() {}

  window.Songs = {
    list: SONGS,
    render: render,
    bind: bind
  };
})();
