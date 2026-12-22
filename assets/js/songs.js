(function () {
  'use strict';

  /* 官方原版儿歌：歌词来自 Super Simple Songs 官方歌曲页；音频跳转国内平台收听，不内嵌版权音频 */
  function searchLinks(keyword) {
    var kw = encodeURIComponent(keyword);
    return [
      { label: '📺 B 站听原版', url: 'https://search.bilibili.com/all?keyword=' + kw },
      { label: '🎵 QQ 音乐', url: 'https://y.qq.com/n/ryqq/search?w=' + kw },
      { label: '🎧 网易云音乐', url: 'https://music.163.com/#/search/m/?s=' + kw }
    ];
  }

  var SONGS = {
    'hello': {
      title: 'Hello!',
      zh: '你好歌 · Super Simple Songs',
      icon: '👋',
      keyword: 'Super Simple Songs Hello 儿歌',
      collection: null,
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
      collection: 'https://y.qq.com/n/ryqq/playlist/9776057641',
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
    var links = searchLinks(song.keyword).map(function (l) {
      return '<a class="class-song-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + l.label + '</a>';
    }).join('');
    var collection = song.collection
      ? '<div class="class-song-collection">🎁 已整理好的 QQ 音乐歌单（含本首）：<a href="' +
        esc(song.collection) + '" target="_blank" rel="noopener">点此打开</a></div>'
      : '';
    return '<div class="class-song" data-song="' + esc(id) + '">' +
      '<div class="class-song-head"><div><strong>' + song.icon + ' ' + esc(song.title) + '</strong>' +
      '<span>' + esc(song.zh) + '</span></div></div>' +
      '<div class="class-song-links">' + links + '</div>' +
      collection +
      '<div class="class-song-lyrics">' + song.lyrics.map(function (l) {
        return '<div>' + esc(l) + '</div>';
      }).join('') + '</div>' +
      '<div class="class-song-foot">歌词来源：Super Simple Songs 官方 · 音频在上方国内平台点开即听（搜索词已填好）</div>' +
      '</div>';
  }

  function bind() {}

  window.Songs = {
    list: SONGS,
    render: render,
    bind: bind
  };
})();
