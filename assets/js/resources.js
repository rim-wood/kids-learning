(function () {
  'use strict';

  /* 免费正版绘本平台直达推荐：仅做链接引导，不搬运任何受版权保护的内容 */
  var BOOK_RESOURCES = [
    {
      icon: 'OX',
      name: 'Oxford Owl',
      desc: '牛津大学出版社官方，3–11 岁分级电子书（含 Oxford Reading Tree、Read with Oxford）',
      url: 'https://www.oxfordowl.co.uk/for-home/reading-owl/library-page?view=details&age_group=Age+4-5',
      link: 'Ages 4–5',
      note: '免费，需注册登录；建议电脑或平板阅读'
    },
    {
      icon: 'UL',
      name: 'Unite for Literacy',
      desc: '美国非营利免费图文书库，按动物等主题分类，多数配英文旁白音频',
      url: 'https://www.uniteforliteracy.com/',
      link: 'Open Library',
      note: '零基础友好，图文简短，适合亲子共读'
    },
    {
      icon: 'SF',
      name: 'Starfall',
      desc: '字母、自然拼读与简单绘本，带跟读功能',
      url: 'https://www.starfall.com/',
      link: 'Open Site',
      note: '基础内容免费，适合启蒙'
    },
    {
      icon: 'SO',
      name: 'Storyline Online',
      desc: '美国演员工会基金会公益项目，知名演员朗读绘本视频，附读后活动',
      url: 'https://www.storylineonline.net/',
      link: 'Open Site',
      note: '适合听力输入，看完聊一句剧情'
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderBooks() {
    var items = BOOK_RESOURCES.map(function (r) {
      return '<div class="res-item"><span class="res-icon">' + r.icon + '</span>' +
        '<div class="res-body">' +
        '<div class="res-head"><strong>' + esc(r.name) + '</strong>' +
        '<a class="res-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.link) + '</a></div>' +
        '<div class="res-desc">' + esc(r.desc) + '</div>' +
        '<div class="res-note">' + esc(r.note) + '</div>' +
        '</div></div>';
    }).join('');
    return '<div class="res-box">' +
      '<div class="res-box-head">Free Picture Book Resources</div>' +
      '<div class="res-list">' + items + '</div>' +
      '<div class="res-foot">以上均为官方/公益免费平台，版权归各平台所有，需在其站内阅读；本页仅做直达推荐，不转载内容。</div>' +
      '</div>';
  }

  window.Resources = {
    books: BOOK_RESOURCES,
    renderBooks: renderBooks
  };
})();
