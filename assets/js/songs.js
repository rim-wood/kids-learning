(function () {
  'use strict';

  /* 官方原版儿歌：歌词节选自官方歌曲页；站内无版权音频，仅做文字推荐 */
  var SONGS = {
    'hello': {
      title: 'Hello!',
      zh: '你好歌 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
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
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Old MacDonald Had a Farm',
      lyrics: [
        'Old MacDonald had a farm. E-I-E-I-O.',
        'And on that farm he had a pig. E-I-E-I-O.',
        'With an oink oink here, and an oink oink there.',
        'Here an oink, there an oink, everywhere an oink oink.',
        'Old MacDonald had a farm. E-I-E-I-O.'
      ]
    },
    'walking-walking': {
      title: 'Walking, Walking',
      zh: '走一走，跑一跑 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Walking Walking',
      lyrics: [
        'Walking, walking, walking, walking.',
        'Hop, hop, hop. Hop, hop, hop.',
        'Running, running, running. Running, running, running.',
        'Now let’s stop. Now let’s stop.',
        'Tiptoe, tiptoe, tiptoe. Jump, jump, jump.'
      ]
    },
    'five-little-ducks': {
      title: 'Five Little Ducks',
      zh: '五只小鸭子 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Five Little Ducks',
      lyrics: [
        'Five little ducks went out one day,',
        'over the hill and far away.',
        'Mother duck said, "Quack, quack, quack, quack."',
        'But only four little ducks came back.',
        'One, two, three, four.'
      ]
    },
    'how-many-fingers': {
      title: 'How Many Fingers?',
      zh: '数数手指头 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs How Many Fingers',
      lyrics: [
        'How many fingers on one hand?',
        'Let’s all count together: 1, 2, 3, 4, 5.',
        'How many fingers on two hands?',
        '1, 2, 3, 4, 5, 6, 7, 8, 9, 10.',
        'Clap, clap, clap your hands with me.'
      ]
    },
    'head-shoulders-knees-and-toes': {
      title: 'Head, Shoulders, Knees and Toes',
      zh: '头、肩膀、膝盖和脚趾 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Head Shoulders Knees and Toes',
      lyrics: [
        'Head, shoulders, knees and toes, knees and toes.',
        'Head, shoulders, knees and toes, knees and toes.',
        'And eyes, and ears, and mouth, and nose.',
        'Head, shoulders, knees and toes, knees and toes.'
      ]
    },
    'simon-says': {
      title: 'Simon Says',
      zh: '西蒙说 · 动作指令儿歌',
      source: '经典英文动作儿歌（Hey Dee Ho 版）',
      keyword: 'Simon Says kids action song Hey Dee Ho',
      lyrics: [
        'I’d like to play a game that is so much fun.',
        'The name of the game is Simple Simon Says.',
        'Put your hands in the air, Simple Simon says.',
        'Shake them all about, Simple Simon says.',
        'Do it when Simon says, and you will never be out.'
      ]
    },
    'do-you-like-broccoli-ice-cream': {
      title: 'Do You Like Broccoli Ice Cream?',
      zh: '你喜欢西兰花冰淇淋吗 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Do You Like Broccoli Ice Cream',
      lyrics: [
        'Do you like broccoli? Yes, I do. Yes, I do.',
        'Do you like ice cream? Yes, I do. Yes, I do.',
        'Do you like broccoli ice cream? No, I don’t. YUCK!',
        'Do you like donuts? Yes, I do. Yes, I do.',
        'Do you like donut juice? No, I don’t. YUCK!'
      ]
    },
    'if-youre-happy-and-you-know-it': {
      title: 'If You’re Happy and You Know It',
      zh: '如果感到幸福你就拍拍手 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs If You’re Happy And You Know It',
      lyrics: [
        'If you’re happy and you know it, clap your hands. (Clap, clap)',
        'If you’re happy and you know it, clap your hands. (Clap, clap)',
        'If you’re happy and you know it, then your face will surely show it.',
        'If you’re happy and you know it, clap your hands. (Clap, clap)',
        'If you’re happy and you know it, stomp your feet. (Stomp, stomp)'
      ]
    },
    'put-on-your-shoes': {
      title: 'Put On Your Shoes',
      zh: '穿上你的鞋 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Put On Your Shoes',
      lyrics: [
        'Put on your shoes, your shoes, your shoes.',
        'Put on your shoes. Let’s go outside.',
        'Hurry up, hurry up, hurry hurry up.',
        'Put on your jacket, your jacket, your jacket.',
        'Put on your jacket. Let’s go outside.'
      ]
    },
    'hows-the-weather': {
      title: 'How’s the Weather?',
      zh: '今天天气怎么样 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Hows the Weather',
      lyrics: [
        'How’s the weather? How’s the weather?',
        'How’s the weather today?',
        'Is it sunny? Is it rainy?',
        'Is it cloudy? Is it snowy?',
        'How’s the weather today?'
      ]
    },
    'in-and-out': {
      title: 'Open Shut Them (In and Out)',
      zh: '打开合上 · In and Out / Over and Under 段 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Open Shut Them In and Out',
      lyrics: [
        'In and out. In and out.',
        'In, in, in, in. Out, out, out.',
        'In and out. In and out.',
        'Over and under. Over and under.',
        'Over, over, over, over. Under, under, under.'
      ]
    },
    'where-is-thumbkin': {
      title: 'Where Is Thumbkin?',
      zh: '大拇指在哪里 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Where Is Thumbkin',
      lyrics: [
        'Where is Thumbkin? Where is Thumbkin?',
        'Here I am. Here I am.',
        'How are you today, sir?',
        'Very well, I thank you.',
        'Run away. Run away.'
      ]
    },
    'this-is-the-way': {
      title: 'This Is the Way',
      zh: '我们就是这样做的 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs This Is the Way',
      lyrics: [
        'This is the way we wash our face, wash our face, wash our face.',
        'This is the way we wash our face, early in the morning.',
        'This is the way we brush our teeth, brush our teeth, brush our teeth.',
        'This is the way we get dressed, get dressed, get dressed.',
        'This is the way we go to school, early in the morning.'
      ]
    },
    'the-wheels-on-the-bus': {
      title: 'The Wheels on the Bus',
      zh: '公交车的轮子 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs The Wheels on the Bus',
      lyrics: [
        'The wheels on the bus go round and round.',
        'Round and round. Round and round.',
        'The door on the bus goes open and shut.',
        'The wipers on the bus go swish, swish, swish.',
        'The horn on the bus goes beep, beep, beep.'
      ]
    },
    'mr-golden-sun': {
      title: 'Mr. Golden Sun',
      zh: '金色太阳公公 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Mr. Golden Sun',
      lyrics: [
        'Oh Mr. Sun, Sun, Mr. Golden Sun, please shine down on me.',
        'Oh Mr. Sun, Sun, Mr. Golden Sun, hiding behind the tree.',
        'These little children are asking you',
        'to please come out so they can play with you.',
        'Oh Mr. Sun, Sun, Mr. Golden Sun, please shine down on me.'
      ]
    },
    'twinkle-twinkle-little-star': {
      title: 'Twinkle Twinkle Little Star',
      zh: '一闪一闪小星星 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Twinkle Twinkle Little Star',
      lyrics: [
        'Twinkle, twinkle, little star.',
        'How I wonder what you are.',
        'Up above the world so high,',
        'like a diamond in the sky.',
        'Twinkle, twinkle, little star.'
      ]
    },
    'make-a-circle': {
      title: 'Make a Circle',
      zh: '围个圈 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs Make a Circle',
      lyrics: [
        'Make a circle, big big big. Small small small.',
        'Big big big. Make a circle, small small small.',
        'Make a circle, round and round. Round and round.',
        'Make a circle, up up up. Down down down.',
        'Make a circle, down down down. Now sit down.'
      ]
    },
    'the-bear-went-over-the-mountain': {
      title: 'The Bear Went Over the Mountain',
      zh: '小熊翻过大山 · Super Simple Songs',
      source: 'Super Simple Songs 官方',
      keyword: 'Super Simple Songs The Bear Went Over the Mountain',
      lyrics: [
        'The bear went over the mountain,',
        'the bear went over the mountain,',
        'the bear went over the mountain',
        'to see what she could see.',
        'And all that she could see was the other side of the mountain.'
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
      '<div class="class-song-head"><div><strong>' + esc(song.title) + '</strong>' +
      '<span>' + esc(song.zh) + '</span></div></div>' +
      '<div class="class-song-lyrics">' + song.lyrics.map(function (l) {
        return '<div>' + esc(l) + '</div>';
      }).join('') + '</div>' +
      '<div class="class-song-tip">听原版：在 B站 / QQ音乐 / 网易云音乐 搜索「' + esc(song.keyword) + '」' +
      '（歌词来源：' + esc(song.source || 'Super Simple Songs 官方') + '）</div>' +
      '</div>';
  }

  function bind() {}

  window.Songs = {
    list: SONGS,
    render: render,
    bind: bind
  };
})();
