(function () {
  'use strict';

  /* 官方原版儿歌：歌词来自 Super Simple Songs 官方歌曲页，音频跳转官方渠道播放，不内嵌版权音频 */
  var SONGS = {
    'hello': {
      title: 'Hello!',
      zh: '你好歌 · Super Simple Songs',
      icon: '👋',
      video: 'https://www.youtube.com/watch?v=tVlcKp3bWH8',
      page: 'https://supersimple.com/song/hello/',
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
      video: 'https://www.youtube.com/watch?v=_6HzoUcx3eo',
      page: 'https://supersimple.com/song/old-macdonald-had-a-farm-2018',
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
      '<span>' + esc(song.zh) + '</span></div>' +
      '<a class="class-song-play" href="' + esc(song.video) + '" target="_blank" rel="noopener">▶ 听原版儿歌</a></div>' +
      '<div class="class-song-lyrics">' + song.lyrics.map(function (l) {
        return '<div>' + esc(l) + '</div>';
      }).join('') + '</div>' +
      '<div class="class-song-foot">歌词来源：<a href="' + esc(song.page) + '" target="_blank" rel="noopener">Super Simple Songs 官方</a>' +
      ' · 也可在 Apple Music / Spotify / YouTube Kids 搜索「' + esc(song.title) + '」' +
      ' · <a href="https://www.bilibili.com/" target="_blank" rel="noopener">B 站</a>搜歌名听原版</div>' +
      '</div>';
  }

  function bind() {}

  window.Songs = {
    list: SONGS,
    render: render,
    bind: bind
  };
})();
