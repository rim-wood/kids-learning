window.registerSubject('english', {
  name: '英语',
  en: 'English',
  description: '2027 全年英语启蒙 · 12 个主题月、48 个教学周。把孩子已会的单词，连成听得懂、答得出、说得出的有意义表达。',
  categories: [
    { id: 'm1', name: '1月 · 动物表达', en: 'Animals', color: '#f2724c' },
    { id: 'm2', name: '2月 · 玩具与数量', en: 'Toys & Numbers', color: '#e09835' },
    { id: 'm3', name: '3月 · 身体与动作', en: 'Body & Actions', color: '#d96b9b' },
    { id: 'm4', name: '4月 · 食物与喜好', en: 'Food & Likes', color: '#2aa89b' },
    { id: 'm5', name: '5月 · 家人和情绪', en: 'Family & Feelings', color: '#6b7cf6' },
    { id: 'm6', name: '6月 · 衣物与天气', en: 'Clothes & Weather', color: '#3d9ad6' },
    { id: 'm7', name: '7月 · 家与方位', en: 'Home & Positions', color: '#54a96b' },
    { id: 'm8', name: '8月 · 日常生活', en: 'My Day', color: '#b5652e' },
    { id: 'm9', name: '9月 · 交通与出行', en: 'Transport', color: '#4b8bf4' },
    { id: 'm10', name: '10月 · 自然与户外', en: 'Nature', color: '#46a870' },
    { id: 'm11', name: '11月 · 故事与描述', en: 'Stories', color: '#9b6bd6' },
    { id: 'm12', name: '12月 · 全年复习', en: 'Review & Show', color: '#d9534f' }
  ],
  lessons: [
    /* ============ Q1 · 1–3 月　词块 → 短句 ============ */
    {
      id: '2027-01-w1',
      title: '1月 W1 · 宠物与 It\'s a...',
      enTitle: 'Pets & It\'s a...',
      category: 'm1',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      featured: true,
      summary: '用已会的动物词练整句 It\'s a cat / It\'s a dog.，建立开口信心，不考单词。',
      tip: '全年起点：不重新教 cat / dog，只把已知名词装进句子框架。孩子说 "Cat!" 就接成 "Yes, it\'s a cat."，不要求重说。',
      vocab: [
        { word: 'cat', zh: '猫', example: "It's a cat." },
        { word: 'dog', zh: '狗', example: "It's a dog." },
        { word: 'bird', zh: '鸟', example: "It's a bird." },
        { word: 'brown', zh: '棕色', example: "It's a brown dog." },
        { word: 'white', zh: '白色', example: "It's a white cat." }
      ],
      sentences: [
        { en: "Look! What's this?", zh: '看！这是什么？' },
        { en: "It's a cat. It's a dog.", zh: '它是一只猫。它是一只狗。' },
        { en: "It's a brown dog.", zh: '它是一只棕色的狗。' },
        { en: 'Show me the dog.', zh: '指给我看狗。' }
      ],
      notes: [
        '主教材：绘本《Brown Bear, Brown Bear, What Do You See?》／儿歌 "Old MacDonald Had a Farm"／动画 Peppa Pig S1《Zoo》（5 分钟/集，每天 ≤15 分钟）',
        '课后练习 W1：动物图卡配对 Match the Animals — 图卡一式两份扣在桌上，翻两张找一样的；翻对一张家长说一句 It\'s a dog.（练「听懂」）',
        '主游戏：动物图卡快闪，家长说整句孩子指图；周四手偶问 What is it?，孩子答 "Cat!" 就接整句',
        '复现：颜色词叠加，It\'s a brown dog.',
        '周末生活：路上看到狗说 Look! It\'s a dog.；睡前把本周句子再念给孩子听',
        '记录三档：听懂 / 会说 / 需复习，不计分；月底用 3 张动物图说 3 句（含一句 can）'
      ]
    },
    {
      id: '2027-01-w2',
      title: '1月 W2 · 农场动物与颜色',
      enTitle: 'Farm Animals & Colours',
      category: 'm1',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '农场动物 + 颜色叠加：Look! A white duck. 已会的动物跳过，只补缺。',
      tip: '听叫声找图、涂色页都只涂不写。颜色是复现旧词，重点是「动物 + 颜色」两个词一起听懂。',
      vocab: [
        { word: 'cow', zh: '奶牛', example: 'A cow. Moo!' },
        { word: 'pig', zh: '猪', example: 'The pink pig.' },
        { word: 'duck', zh: '鸭子', example: 'A white duck.' },
        { word: 'pink', zh: '粉色', example: 'Show me the pink pig.' },
        { word: 'moo', zh: '哞（牛叫声）', example: 'Which one says moo?' }
      ],
      sentences: [
        { en: 'Look! A white duck.', zh: '看！一只白色的鸭子。' },
        { en: 'Which one says moo?', zh: '哪一只会哞哞叫？' },
        { en: 'Show me the pink pig.', zh: '把粉色的猪指给我看。' },
        { en: "It's white milk.", zh: '牛奶是白色的。' }
      ],
      notes: [
        '主教材：Old MacDonald 配套绘本／儿歌 "Old MacDonald Had a Farm"／动物涂色页',
        '课后练习 W2：听叫声贴贴纸 Listen & Stick — 家长学叫声，孩子把贴纸贴到对应动物上（练「听懂」）',
        '主游戏：学叫声找图；周四家长故意说错 A black duck? 引导孩子喊 No! White!',
        '复现：全部颜色词；早餐指牛奶说 It\'s white milk.',
        '周末生活：吃早餐指牛奶说 It\'s white milk.；看到路上的动物说颜色 + 动物',
        '月底练习：我的动物小书 My Animal Book — 4 张动物图钉成一本，逐页说一句，录 30 秒音频留档'
      ]
    },
    {
      id: '2027-01-w3',
      title: '1月 W3 · 动作词与 can',
      enTitle: 'Actions & Can',
      category: 'm1',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '本月核心台阶：A bird can fly. / A fish can swim. 用动作把动物和能力连起来。',
      tip: 'can 只作整体语块输入，不解释语法。TPR 边说边做，孩子先做动作、后说单词即达标。',
      vocab: [
        { word: 'run', zh: '跑', example: 'I can run!' },
        { word: 'jump', zh: '跳', example: 'I can jump!' },
        { word: 'swim', zh: '游泳', example: 'A fish can swim.' },
        { word: 'fly', zh: '飞', example: 'A bird can fly.' },
        { word: 'fish', zh: '鱼', example: 'A fish can swim.' }
      ],
      sentences: [
        { en: 'A bird can fly.', zh: '小鸟会飞。' },
        { en: 'A fish can swim.', zh: '小鱼会游泳。' },
        { en: 'What can a bird do? — Fly!', zh: '小鸟会做什么？——飞！' },
        { en: 'I can jump!', zh: '我会跳！' }
      ],
      notes: [
        '主教材：绘本《From Head to Toe》（动作预热）／儿歌与动作 TPR',
        '课后练习 W3：动物动作指令卡 A Bird Can Fly — 抽一张动物卡，背面写动作，家长先示范 A bird can fly!，一起做动作（练「综合」）',
        '主游戏：说 A bird can fly 就一起展开双臂飞；周二家长说动作词孩子做，速度渐快',
        '复现：1 月动物词、A bird can fly.',
        '周末生活：户外跑跳时说 I can jump!，孩子跟着一起做',
        '记录三档：听动作做动作 + 抽卡说 can，说单词即达标'
      ]
    },
    {
      id: '2027-01-w4',
      title: '1月 W4 · 猜动物与数字复现',
      enTitle: 'Is It a...? & Numbers',
      category: 'm1',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '第一次练主动提问与判断：Is it a...? — Yes! / No!，并复现数字 1–10。',
      tip: '这是孩子第一次自己提问，答对就交换角色。沉默时继续用英语自问自答，不催「你说呀」。',
      vocab: [
        { word: 'is it', zh: '它是……吗', example: 'Is it a dog?' },
        { word: 'yes', zh: '是', example: 'Yes, it is!' },
        { word: 'no', zh: '不是', example: "No! It's a cat." },
        { word: 'bag', zh: '袋子', example: 'A toy in the bag.' },
        { word: 'ten', zh: '十', example: 'Count the animals, one to ten.' }
      ],
      sentences: [
        { en: 'Is it a dog? — Yes! / No!', zh: '它是一只狗吗？——是！／不是！' },
        { en: "No! It's a cat.", zh: '不是！它是一只猫。' },
        { en: 'I see... Is it a bus?', zh: '我看见……它是一辆公交车吗？' }
      ],
      notes: [
        '主教材：绘本《Dear Zoo》／动物玩具与不透明布袋',
        '课后练习 W4：摸袋猜动物 Is It a...? — 玩具动物装进布袋摸一摸猜，猜错说 No、猜对说 Yes，不要求整句（练「会说」）',
        '主游戏：摸袋猜物 3 轮；周四孩子自己提问 Is it a...?，家长答 Yes/No',
        '复现：数字 1–10（数动物）、1 月颜色与动物词',
        '周末生活：车窗外面玩 I see... Is it a bus? 一路猜着走',
        '月底小展示：用 3 张动物图说 3 句（含一句 can），只记录「听懂 / 会说 / 需复习」'
      ]
    },

    /* ============ 2 月 · 玩具与数量 ============ */
    {
      id: '2027-02-w1',
      title: '2月 W1 · 玩具词',
      enTitle: 'Toy Words',
      category: 'm2',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '玩具箱里摸一个说一个：A ball. A car. A teddy. 冠词整体输入。',
      tip: '玩具词孩子多已认识，重点听「a + 名词」的整块节奏；复现颜色时说 a red car。',
      vocab: [
        { word: 'ball', zh: '球', example: 'A ball.' },
        { word: 'car', zh: '小汽车', example: 'A red car.' },
        { word: 'doll', zh: '洋娃娃', example: 'A doll.' },
        { word: 'teddy', zh: '泰迪熊', example: 'Find the teddy.' },
        { word: 'blocks', zh: '积木', example: 'Six blocks.' }
      ],
      sentences: [
        { en: 'A ball! A car! A teddy!', zh: '一个球！一辆车！一只泰迪熊！' },
        { en: 'Find the teddy.', zh: '找到泰迪熊。' },
        { en: "Give me the ball, please.", zh: '请把球给我。' },
        { en: "What's missing?", zh: '少了什么？' }
      ],
      notes: [
        '主教材：绘本《One Fish Two Fish Red Fish Blue Fish》／儿歌 "Five Little Ducks"／动画 Maisy 数数集／自制玩具图卡 5 张 + 数字卡 1–10',
        '课后练习 W1：摸袋找玩具 Feely Bag — 5 件不同质感玩具装袋，摸到后家长说 A ball! 孩子指认（练「听懂」）',
        '主游戏：玩具箱「摸一个说一个」；周四藏起一个玩具问 What\'s missing?',
        '复现：颜色 a red car；收玩具时说 Give me the ball, please.',
        '周末生活：收玩具时边说边收',
        '记录三档：摸一个说一个，3–5 个即可'
      ]
    },
    {
      id: '2027-02-w2',
      title: '2月 W2 · How many?（1–5）',
      enTitle: 'How Many? 1–5',
      category: 'm2',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '数量问答 1–5：How many cars? — Three! 指一个数一个，只数不考。',
      tip: '数字只作图片和点数用，不要求认读字形。孩子说 "Three!" 或指数字卡都算达标。',
      vocab: [
        { word: 'one', zh: '一', example: 'One car.' },
        { word: 'two', zh: '二', example: 'Two cars.' },
        { word: 'three', zh: '三', example: 'Three cars!' },
        { word: 'four', zh: '四', example: 'Four blocks.' },
        { word: 'five', zh: '五', example: 'Five little ducks.' }
      ],
      sentences: [
        { en: 'How many cars? — Three!', zh: '有几辆车？——三辆！' },
        { en: 'One, two, three — three cars!', zh: '一、二、三——三辆车！' },
        { en: 'How many steps?', zh: '有几级台阶？' }
      ],
      notes: [
        '主教材：儿歌 "Five Little Ducks" / "How Many Fingers?"／停车场玩具车',
        '课后练习 W2：点数贴纸 How Many? — 纸上画 1–5 个玩具，家长问 How many cars?，孩子贴数字（练「听懂」）',
        '主游戏：停车场数车、贴纸点数；周四孩子问家长 How many?，家长故意数错让孩子纠正',
        '复现：数字 1–5、2 月玩具词',
        '周末生活：数楼梯、数水果，只数不考',
        '记录三档：点数贴纸 + 听词找数'
      ]
    },
    {
      id: '2027-02-w3',
      title: '2月 W3 · I have...（6–10）',
      enTitle: 'I Have... 6–10',
      category: 'm2',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '6–10 点数 + 拥有表达：I have six blocks. 复数只作听力输入。',
      tip: '孩子说 "two car" 时只重复正确版本 "Two cars!"，不讲复数规则、不纠错。',
      vocab: [
        { word: 'six', zh: '六', example: 'I have six blocks.' },
        { word: 'seven', zh: '七', example: 'Seven cars.' },
        { word: 'eight', zh: '八', example: 'Eight blocks.' },
        { word: 'nine', zh: '九', example: 'Nine balls.' },
        { word: 'ten', zh: '十', example: 'Ten little ducks.' }
      ],
      sentences: [
        { en: 'I have six blocks.', zh: '我有六块积木。' },
        { en: 'I have four, you have three.', zh: '我有四个，你有三个。' },
        { en: 'I have two.', zh: '我有两个。' }
      ],
      notes: [
        '主教材：数数绘本／数字连线图 6–10／积木',
        '课后练习 W3：数字连线 Count & Match 6–10 — 左边 6–10 圆点组，右边数字，家长念数字孩子连线（数字只作图，不要求认读）',
        '主游戏：分玩具 I have four, you have three，孩子按数拿',
        '复现：数字 6–10、玩具词；复数只作听力 cars / blocks',
        '周末生活：分筷子、分碗分勺时说 I have two.',
        '记录三档：数字连线 + 分玩具'
      ]
    },
    {
      id: '2027-02-w4',
      title: '2月 W4 · 三重叠加 I have two red cars',
      enTitle: 'Number + Colour + Noun',
      category: 'm2',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '数量 + 颜色 + 名词三重叠加：I have two red cars. 无新词，只做组合。',
      tip: '手指点数、颜色、物体依次点出来，帮孩子把三个信息排成一句话；说不全家长自然补上。',
      vocab: [
        { word: 'red', zh: '红色', example: 'Two red cars.' },
        { word: 'two', zh: '两个', example: 'I have two red cars.' },
        { word: 'cars', zh: '小汽车（复数）', example: 'Colour two cars red.' },
        { word: 'brown', zh: '棕色', example: 'Two brown dogs.' },
        { word: 'things', zh: '东西', example: 'Two red things!' }
      ],
      sentences: [
        { en: 'I have two red cars.', zh: '我有两辆红色的小汽车。' },
        { en: 'Colour two cars red.', zh: '给两辆小汽车涂红色。' },
        { en: 'Two brown dogs.', zh: '两只棕色的狗。' }
      ],
      notes: [
        '主教材：黑白玩具线图 + 彩笔／圆点贴纸',
        '课后练习 W4：分类涂色 Two Red Cars — 听指令 Colour two cars red.，练数量 + 颜色 + 名词（练「综合」）',
        '主游戏：找玩具、数玩具、说颜色三连任务；混入 1 月动物 two brown dogs',
        '复现：1 月动物词、数字 1–10、全部颜色',
        '周末生活：超市找「两个红色的东西」Two red things!',
        '月底小展示：摆 5 件玩具，挑一件说一句带数量或颜色的话；只说 "Two!" 也算达标',
        '月底练习：数玩具记录表 My Toy Count — 球/车/玩偶各数一遍画点，最后说 I have three cars.'
      ]
    },

    /* ============ 3 月 · 身体与动作 ============ */
    {
      id: '2027-03-w1',
      title: '3月 W1 · 五官与 Touch 指令',
      enTitle: 'Face & Touch',
      category: 'm3',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: 'TPR 指令月开启：五官词补缺 + Touch your nose. 只补不会的，听懂比说出更重要。',
      tip: '本月以「听懂后指对、做对」为主，不要求开口说身体部位。家长说指令配手势，不立刻翻中文。',
      vocab: [
        { word: 'head', zh: '头', example: 'Touch your head.' },
        { word: 'eyes', zh: '眼睛', example: 'Touch your eyes.' },
        { word: 'nose', zh: '鼻子', example: 'Touch your nose!' },
        { word: 'mouth', zh: '嘴巴', example: 'Touch your mouth.' },
        { word: 'hands', zh: '手', example: 'Clap your hands.' }
      ],
      sentences: [
        { en: 'Touch your eyes.', zh: '摸摸你的眼睛。' },
        { en: 'Show me your nose.', zh: '给我看你的鼻子。' },
        { en: 'Wash your face.', zh: '洗洗脸。' }
      ],
      notes: [
        '主教材：绘本《From Head to Toe》／儿歌 "Head, Shoulders, Knees and Toes"／五官贴纸',
        '课后练习 W1：五官贴纸 Face Builder — 空白脸上贴五官，家长说 Put on the nose.，孩子贴（练「听懂」）',
        '主游戏：家长说孩子指，再交换角色；周四孩子发令 Touch your ears!，家长故意指错让孩子纠正',
        '复现：颜色 touch the red block',
        '周末生活：洗脸时说 Wash your face. 边说边做',
        '记录三档：连做 5 个指令不出错即可，只记「听懂」'
      ]
    },
    {
      id: '2027-03-w2',
      title: '3月 W2 · 四肢与颜色复现',
      enTitle: 'Arms, Legs & Feet',
      category: 'm3',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '四肢词 + 律动：Where are your feet? 越唱越快，边唱边指。',
      tip: '用身体律动记单词，比坐着我读你跟有效得多；穿袜子时顺口带出 Two feet, two socks!',
      vocab: [
        { word: 'arms', zh: '手臂', example: 'Show me your arms.' },
        { word: 'legs', zh: '腿', example: 'Move your legs.' },
        { word: 'feet', zh: '脚', example: 'Where are your feet?' },
        { word: 'ears', zh: '耳朵', example: 'Touch your ears.' },
        { word: 'shoulders', zh: '肩膀', example: 'Head, shoulders, knees and toes.' }
      ],
      sentences: [
        { en: 'Where are your feet? — Here!', zh: '你的脚在哪里？——在这里！' },
        { en: 'Show me your feet.', zh: '把脚给我看看。' },
        { en: 'Two feet, two socks!', zh: '两只脚，两只袜子！' }
      ],
      notes: [
        '主教材：儿歌 "Head, Shoulders, Knees and Toes"／身体拼图（打印人像剪 6 块）',
        '课后练习 W2：身体拼图 Body Puzzle — 剪成头/手臂/腿/脚拼起来，拼一块说一个部位，贴到色纸上复现颜色（练「听懂」）',
        '主游戏：唱律动边唱边指；Show me your feet. 孩子抬脚',
        '复现：全部颜色词',
        '周末生活：穿袜子时说 Two feet, two socks!',
        '记录三档：律动 + 指认部位'
      ]
    },
    {
      id: '2027-03-w3',
      title: '3月 W3 · 动作指令 4 个',
      enTitle: 'Action Commands',
      category: 'm3',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: 'Clap! Jump! Turn around! 动作接龙越做越快，复现 1 月 run / swim / fly。',
      tip: '动作卡抽一张做一个，全家一起动起来。这个年龄段「先动后说」最自然。',
      vocab: [
        { word: 'touch', zh: '摸', example: 'Touch your nose.' },
        { word: 'clap', zh: '拍手', example: 'Clap your hands!' },
        { word: 'jump', zh: '跳', example: 'Jump! Jump!' },
        { word: 'turn around', zh: '转一圈', example: 'Turn around!' },
        { word: 'fly', zh: '飞', example: 'A bird can fly.' }
      ],
      sentences: [
        { en: 'Clap your hands!', zh: '拍拍手！' },
        { en: 'Jump! Clap! Turn around!', zh: '跳！拍手！转一圈！' },
        { en: 'Your turn! You say it, I do it.', zh: '轮到你！你说，我来做。' }
      ],
      notes: [
        '主教材：动作儿歌 + 自制动作指令卡（画动作小人）',
        '课后练习 W3：指令卡转转转 Action Cards — 4 张动作卡，抽到 jump 就跳，速度越来越快（练「综合」）',
        '主游戏：动作接龙；周四孩子抽卡发令、家长做动作，孩子检查对错',
        '复现：1 月 run / swim / fly、3 月身体部位',
        '周末生活：公园里玩「我说你做」，全家一起做动作',
        '记录三档：听指令做动作 5 个，只记「听懂」'
      ]
    },
    {
      id: '2027-03-w4',
      title: '3月 W4 · Simon Says 闯关',
      enTitle: 'Simon Says',
      category: 'm3',
      level: 'Q1 词块→短句',
      age: '4.5-5岁',
      minutes: 20,
      summary: '听到 Simon Says 才做动作，家长故意做错让孩子当裁判，复现 1–2 月全部词。',
      tip: '「纠错」是 4–6 岁最强的输出动机：家长故意听错、做错，把裁判权交给孩子。',
      vocab: [
        { word: 'Simon Says', zh: '西蒙说（游戏口令）', example: 'Simon Says, touch your nose!' },
        { word: 'red', zh: '红色', example: 'Touch the red car.' },
        { word: 'car', zh: '小汽车', example: 'Touch the red car.' },
        { word: 'nose', zh: '鼻子', example: 'Simon says, touch your nose!' },
        { word: 'jump', zh: '跳', example: 'Simon says, jump!' }
      ],
      sentences: [
        { en: 'Simon Says, touch your nose!', zh: '西蒙说，摸摸你的鼻子！' },
        { en: 'Simon says, touch the red car.', zh: '西蒙说，摸摸红色的小汽车。' },
        { en: 'No! You did it wrong!', zh: '不对！你做错啦！' }
      ],
      notes: [
        '主教材：Simon Says 游戏 + 1–2 月图卡混合',
        '课后练习 W4：Simon Says 闯关 — 家长发令故意做错让孩子纠正，把 1–2 月词混进指令 Touch the red car（练「听懂」）',
        '主游戏：完整玩 3 轮 Simon Says；孩子交换发令',
        '复现：1–2 月玩具、动物、颜色与 3 月动作指令',
        '周末生活：洗澡时玩一轮，把本周指令全过一遍',
        '月底小展示：连做 5 个不同指令不出错即可；不要求说出身体部位英文',
        '月底练习：身体部位小测 Point to... — 连做 5 个指令，为 Q1 小结留底',
        '机动周（3 月第 5 周）：身体与动作补漏 + Q1 小结；重玩 Simon Says，记录 Q1 三档表现'
      ]
    },

    /* ============ Q2 · 4–6 月　短句 → 问答 ============ */
    {
      id: '2027-04-w1',
      title: '4月 W1 · 水果词',
      enTitle: 'Fruit Words',
      category: 'm4',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: 'An apple. A banana. 真实水果闻一闻、摸一摸，复现颜色 a red apple。',
      tip: '从「说物」走向「表达自己」的第一个月。先用真实食物建立直接理解，不翻译。',
      vocab: [
        { word: 'apple', zh: '苹果', example: 'A red apple.' },
        { word: 'banana', zh: '香蕉', example: 'A banana.' },
        { word: 'orange', zh: '橙子', example: 'An orange.' },
        { word: 'pear', zh: '梨', example: 'A pear.' },
        { word: 'fruit', zh: '水果', example: 'One apple, two oranges!' }
      ],
      sentences: [
        { en: 'An apple. A banana.', zh: '一个苹果。一根香蕉。' },
        { en: "What's this?", zh: '这是什么？' },
        { en: 'Colour the apple red.', zh: '把苹果涂成红色。' }
      ],
      notes: [
        '主教材：绘本《The Very Hungry Caterpillar》／儿歌 "Do You Like Broccoli Ice Cream?"／动画 Peppa Pig《Picnic》／食物卡 8 张 + 喜欢/不喜欢盘子',
        '课后练习 W1：水果涂色 Colour the Fruit — 听指令 Colour the apple red.，只涂不写（练「听懂」）',
        '主游戏：真实水果摆盘、摸袋猜物；周四藏一个水果问 What\'s missing?',
        '复现：颜色 a red apple、2 月数量 One apple, two oranges!',
        '周末生活：洗水果时数一数',
        '记录三档：听词找水果 + 涂色'
      ]
    },
    {
      id: '2027-04-w2',
      title: '4月 W2 · 主食词',
      enTitle: 'Bread, Egg, Milk, Rice',
      category: 'm4',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '早餐桌上实物教学：This is bread. This is milk. 复现 I have...',
      tip: '把英语锚定在每天真实的一餐上，孩子点一样就递过去并接整句 Here\'s your milk.',
      vocab: [
        { word: 'bread', zh: '面包', example: 'This is bread.' },
        { word: 'egg', zh: '鸡蛋', example: 'Show me the egg.' },
        { word: 'milk', zh: '牛奶', example: "Here's your milk." },
        { word: 'rice', zh: '米饭', example: 'I have rice.' },
        { word: 'breakfast', zh: '早餐', example: 'I have milk and bread.' }
      ],
      sentences: [
        { en: 'This is bread. This is milk.', zh: '这是面包。这是牛奶。' },
        { en: "Show me the egg.", zh: '把鸡蛋指给我看。' },
        { en: "Here's your milk.", zh: '给你牛奶。' },
        { en: 'I have milk and bread.', zh: '我有牛奶和面包。' }
      ],
      notes: [
        '主教材：早餐实物 + 食物图卡 + 报菜名贴纸',
        '课后练习 W2：食物配对 Food Match — 早餐桌上摆面包鸡蛋牛奶，把图卡对上去并说 This is bread.（练「听懂」）',
        '主游戏：报菜名贴纸；周四孩子点餐说 Milk!，家长递过去接 Here\'s your milk.',
        '复现：2 月 I have...、颜色与数量',
        '周末生活：早餐全程用英语报菜名，孩子点一样',
        '记录三档：食物配对 + 点餐小游戏'
      ]
    },
    {
      id: '2027-04-w3',
      title: '4月 W3 · I like / I don\'t like',
      enTitle: 'Likes & Dislikes',
      category: 'm4',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      featured: true,
      summary: '第一次表达自己与否定：I like apples. / I don\'t like rice. 用笑脸盘和哭脸盘投票。',
      tip: '否定 don\'t like 和 Yes, I do / No, I don\'t 都只作整体输入，不讲语法；孩子摇头投盘也算会。',
      vocab: [
        { word: 'like', zh: '喜欢', example: 'I like apples.' },
        { word: "don't like", zh: '不喜欢', example: "I don't like rice." },
        { word: 'apples', zh: '苹果（复数）', example: 'I like apples. Yum!' },
        { word: 'rice', zh: '米饭', example: "I don't like rice." },
        { word: 'yum', zh: '好吃', example: 'Yum! I like it!' }
      ],
      sentences: [
        { en: 'I like apples. Yum!', zh: '我喜欢苹果。真好吃！' },
        { en: "I don't like rice.", zh: '我不喜欢米饭。' },
        { en: 'Do you like it? — Yes, I do. / No, I don\'t.', zh: '你喜欢吗？——是的／不，我不喜欢。' }
      ],
      notes: [
        '主教材：儿歌 "Do You Like Broccoli Ice Cream?"／两张盘子（笑脸、哭脸）+ 食物卡',
        '课后练习 W3：喜欢不喜欢分盘 Like / Don\'t Like — 把食物卡投进笑脸盘或哭脸盘，放一张说 I like it 或摇头，家长接完整句（练「会说」）',
        '主游戏：喜好投票；听儿歌做表情，Yes I do / No I don\'t 只作输入',
        '复现：全部食物词、2 月 I have two apples、1 月颜色',
        '周末生活：真实一餐里让孩子投一次票',
        '记录三档：看孩子是否自发表达喜好'
      ]
    },
    {
      id: '2027-04-w4',
      title: '4月 W4 · 野餐问答 Do you like...?',
      enTitle: 'Picnic Talk',
      category: 'm4',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '假装野餐，一问一答：Do you like pears? — Yes, I do. 孩子当主人分食物。',
      tip: '用玩偶降低开口压力：先让玩偶问，孩子只需点头或回答；孩子用中文回答也接住，家长用英语复述即可。',
      vocab: [
        { word: 'pears', zh: '梨（复数）', example: 'Do you like pears?' },
        { word: 'picnic', zh: '野餐', example: "Let's have a picnic!" },
        { word: 'food', zh: '食物', example: 'I like this food.' },
        { word: 'yes', zh: '是的', example: 'Yes, I do!' },
        { word: "don't", zh: '不（否定）', example: "No, I don't." }
      ],
      sentences: [
        { en: 'Do you like pears? — Yes, I do.', zh: '你喜欢梨吗？——是的，我喜欢。' },
        { en: 'Do you like pears? — No, I don\'t.', zh: '你喜欢梨吗？——不，我不喜欢。' },
        { en: 'Have some bread, please.', zh: '请吃点面包。' }
      ],
      notes: [
        '主教材：动画 Peppa Pig《Picnic》／野餐布 + 玩偶 + 食物卡',
        '课后练习 W4：野餐角色扮演 Picnic Talk — 玩偶做客，孩子当主人分食物并提问 Do you like pears?（练「会说」）',
        '主游戏：野餐布 + 玩偶分食物；周一看 Peppa Picnic 聊一句剧情',
        '复现：1 月 Is it a...? 的 Yes/No、4 月食物与喜好',
        '周末生活：吃水果时真的问一次 Do you like apples?',
        '月底小展示：玩偶野餐对话 3 轮；只记录三档',
        '月底练习：食物分类 Sort the Food — 按「水果/主食」分两栏，边贴边说词'
      ]
    },

    /* ============ 5 月 · 家人和情绪 ============ */
    {
      id: '2027-05-w1',
      title: '5月 W1 · 家人称呼',
      enTitle: 'My Family',
      category: 'm5',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '从「说物」到「说人」：Mum, dad, baby! 拿家庭照片逐张介绍。',
      tip: '照片是最有温度教具。孩子说 "Mum!" 就接 "This is mum."，不要求完整复述。',
      vocab: [
        { word: 'mum', zh: '妈妈', example: 'This is mum.' },
        { word: 'dad', zh: '爸爸', example: 'This is dad.' },
        { word: 'sister', zh: '姐妹', example: 'This is my sister.' },
        { word: 'brother', zh: '兄弟', example: 'This is my brother.' },
        { word: 'baby', zh: '宝宝', example: "Baby's nose!" }
      ],
      sentences: [
        { en: 'This is mum. This is dad.', zh: '这是妈妈。这是爸爸。' },
        { en: "Where's mum?", zh: '妈妈在哪里？' },
        { en: "Who's this? — Mum!", zh: '这是谁？——妈妈！' }
      ],
      notes: [
        '主教材：绘本《The Feelings Book》/《When Sophie Gets Angry》／儿歌 "If You\'re Happy and You Know It"／动画 Maisy 情绪家庭集／家庭照片',
        '课后练习 W1：家庭树贴照片 Family Tree — 把家人照片贴到树上，边贴边说 This is mum.（练「听懂」）',
        '主游戏：照片指认、给玩偶分配家人角色；周四指照片问 Who\'s this?',
        '复现：3 月身体词 baby\'s nose',
        '周末生活：看相册逐页说 This is dad.',
        '记录三档：找照片指认 + 说称呼'
      ]
    },
    {
      id: '2027-05-w2',
      title: '5月 W2 · 情绪词',
      enTitle: 'Feelings',
      category: 'm5',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '做表情说情绪：I\'m happy. I\'m tired. 每日心情打卡，从说人走向说感受。',
      tip: '情绪卡只用来玩表情模仿和打卡，不用来考。睡前聊今天的心情，不问英语「怎么说」。',
      vocab: [
        { word: 'happy', zh: '开心', example: "I'm happy!" },
        { word: 'sad', zh: '难过', example: "I'm sad." },
        { word: 'tired', zh: '累', example: "I'm tired." },
        { word: 'angry', zh: '生气', example: "I'm angry." },
        { word: 'feelings', zh: '感受', example: 'Happy, sad, tired, angry.' }
      ],
      sentences: [
        { en: "I'm happy! / I'm sad.", zh: '我很开心！／我很难过。' },
        { en: "How are you? — I'm tired.", zh: '你好吗？——我有点累。' },
        { en: 'Show me happy!', zh: '做个开心的表情！' }
      ],
      notes: [
        '主教材：绘本《The Feelings Book》（Todd Parr）／情绪卡 4 张 + 表情贴纸',
        '课后练习 W2：情绪表情配对 Feelings Match — 表情卡两两配对，或听词举卡，家长说 I\'m happy.，孩子举笑脸卡并做表情（练「听懂」）',
        '主游戏：表情模仿、每日心情打卡；周四问 How are you? 孩子抽卡答 I\'m tired.',
        '复现：颜色配对（只当游戏）',
        '周末生活：睡前聊今天心情，贴一张表情贴',
        '记录三档：情绪打卡 + 表情配对'
      ]
    },
    {
      id: '2027-05-w3',
      title: '5月 W3 · Who\'s this? 介绍他人',
      enTitle: 'Who\'s This?',
      category: 'm5',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '照片盖一半猜人：Who\'s this? — This is my dad. 复现 my / your。',
      tip: '念错、猜错都笑着再来一次。孩子说 "Dad!" 就自然扩展成 "This is my dad."。',
      vocab: [
        { word: "who's this", zh: '这是谁', example: "Who's this?" },
        { word: 'this is', zh: '这是', example: 'This is my dad.' },
        { word: 'my', zh: '我的', example: 'This is my sister.' },
        { word: 'dad', zh: '爸爸', example: 'This is my dad.' },
        { word: 'photo', zh: '照片', example: 'Look at the photo.' }
      ],
      sentences: [
        { en: "Who's this? — This is my dad.", zh: '这是谁？——这是我爸爸。' },
        { en: 'This is my sister.', zh: '这是我姐姐/妹妹。' },
        { en: 'This is my car.', zh: '这是我的小车。' }
      ],
      notes: [
        '主教材：家庭照片卡 + 玩偶',
        '课后练习 W3：猜人卡 Who\'s This? — 照片盖一半露一角，孩子猜 This is my dad.，词或短句都算（练「会说」）',
        '主游戏：照片藏一半猜人；给玩偶分配家人角色演一遍互相介绍',
        '复现：2 月 my / your（This is my car）、5 月家人称呼',
        '周末生活：视频通话时向对方介绍一次家人',
        '记录三档：猜人卡 3 轮 + 介绍 2 人'
      ]
    },
    {
      id: '2027-05-w4',
      title: '5月 W4 · How are you? 问候对话',
      enTitle: 'How Are You?',
      category: 'm5',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '玩偶轮流打招呼：How are you? — I\'m happy. 走完 3 轮有来有回的问答。',
      tip: '孩子用表情或情绪卡回应也算完成，不催开口；混入 4 月 Do you like...? 让旧句型回来。',
      vocab: [
        { word: 'how are you', zh: '你好吗', example: "How are you?" },
        { word: 'hello', zh: '你好', example: 'Hello! How are you?' },
        { word: 'OK', zh: '还好', example: "I'm OK." },
        { word: 'happy', zh: '开心', example: "I'm happy." },
        { word: 'tired', zh: '累', example: "I'm tired." }
      ],
      sentences: [
        { en: "How are you? — I'm happy.", zh: '你好吗？——我很开心。' },
        { en: "How are you? — I'm OK.", zh: '你好吗？——我还好。' },
        { en: 'Do you like pears? — Yes, I do.', zh: '你喜欢梨吗？——是的，我喜欢。' }
      ],
      notes: [
        '主教材：两只玩偶 + 情绪卡／儿歌 "If You\'re Happy and You Know It"',
        '课后练习 W4：问候对话卡 How Are You? — 两个玩偶互相打招呼，抽情绪卡替玩偶答 I\'m tired.（练「会说」）',
        '主游戏：玩偶轮流打招呼 3 轮，混入 4 月 Do you like...?',
        '复现：4 月喜好问答、5 月情绪与家人',
        '周末生活：见面时真的用一次 How are you?',
        '月底小展示：拿 2 张家庭照片做 3 轮问答；愿意参与比答对更重要',
        '月底练习：心情打卡周记 My Week of Feelings — 一周七格贴表情贴，只贴不写',
        '机动周（5 月第 5 周）：让孩子从 1–5 月自己挑一个主题重玩一整周，兴趣是最好的复习'
      ]
    },

    /* ============ 6 月 · 衣物与天气 ============ */
    {
      id: '2027-06-w1',
      title: '6月 W1 · 衣物词',
      enTitle: 'Clothes',
      category: 'm6',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: 'My shirt. My shoes. 拿真衣服边说边穿，把语言接到每天出门前的真实动作上。',
      tip: '每天出门前 1 分钟，是全年最省力的复现场景。复现颜色时说 red socks、a red hat。',
      vocab: [
        { word: 'shirt', zh: '衬衫', example: 'My shirt.' },
        { word: 'shoes', zh: '鞋子', example: 'Put on your shoes.' },
        { word: 'hat', zh: '帽子', example: 'Put on the hat.' },
        { word: 'socks', zh: '袜子', example: 'Two red socks!' },
        { word: 'coat', zh: '外套', example: "Where's your coat?" }
      ],
      sentences: [
        { en: 'My shirt. My shoes.', zh: '我的衬衫。我的鞋子。' },
        { en: 'Put on your shoes.', zh: '穿上你的鞋子。' },
        { en: 'Put on the hat.', zh: '给玩偶戴上帽子。' },
        { en: 'Two red socks!', zh: '两只红袜子！' }
      ],
      notes: [
        '主教材：绘本《Pete the Cat: I Love My White Shoes》／儿歌 "Put On Your Shoes"／动画 Peppa Pig《Rainy Day Game》／衣物卡 5 张',
        '课后练习 W1：找袜子配对 Sock Match — 不同颜色袜子图剪开找同款，配对时说 Two red socks!（练「听懂」）',
        '主游戏：给玩偶穿衣；周四问 Where\'s your coat? 孩子指或说，家长接整句',
        '复现：1 月颜色 red socks、red hat',
        '周末生活：穿衣时说 Put on your shoes.',
        '记录三档：衣物配对 + 指认'
      ]
    },
    {
      id: '2027-06-w2',
      title: '6月 W2 · 天气词',
      enTitle: "How's the Weather?",
      category: 'm6',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '窗边「小小天气预报员」：It\'s sunny. / It\'s rainy. 复现 5 月情绪联想。',
      tip: '每天出门看天说一句就好。下雨→sad 只做情绪联想，不做情绪教学。',
      vocab: [
        { word: 'sunny', zh: '晴天', example: "It's sunny today." },
        { word: 'rainy', zh: '雨天', example: "It's rainy." },
        { word: 'windy', zh: '刮风', example: "It's windy." },
        { word: 'cloudy', zh: '多云', example: "It's cloudy." },
        { word: 'weather', zh: '天气', example: "How's the weather?" }
      ],
      sentences: [
        { en: "Look! It's sunny today.", zh: '看！今天是晴天。' },
        { en: "How's the weather? — It's rainy.", zh: '天气怎么样？——下雨了。' },
        { en: "It's sunny, it's sunny!", zh: '晴天啦，晴天啦！' }
      ],
      notes: [
        '主教材：儿歌 "How\'s the Weather?"／天气卡 4 张 + 天气转盘 + 天气涂色页',
        '课后练习 W2：天气涂色 Colour the Weather — 4 格天气线稿，家长说 It\'s sunny.，孩子给太阳涂色（练「听懂」）',
        '主游戏：窗边看天播报；家长说天气孩子举卡或做动作',
        '复现：5 月情绪（下雨→sad 联想）、1 月颜色',
        '周末生活：每天出门看天说一句',
        '记录三档：天气播报 3 天 + 涂色'
      ]
    },
    {
      id: '2027-06-w3',
      title: '6月 W3 · 穿衣指令与理由',
      enTitle: 'Put On Your Coat',
      category: 'm6',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: '指令 + 理由连成两句：It\'s cold. Put on your coat! 家长故意穿错让孩子纠正。',
      tip: '「大晴天穿外套」的故意犯错最有效：孩子喊出 No! 时，正是主动开口的契机。',
      vocab: [
        { word: 'put on', zh: '穿上', example: 'Put on your coat!' },
        { word: 'take off', zh: '脱下', example: 'Take off your hat.' },
        { word: 'cold', zh: '冷', example: "It's cold." },
        { word: 'hot', zh: '热', example: "It's hot." },
        { word: 'coat', zh: '外套', example: 'Put on your coat.' }
      ],
      sentences: [
        { en: "It's cold. Put on your coat!", zh: '天冷了，穿上你的外套！' },
        { en: "It's hot. Take off your coat.", zh: '天热了，脱下外套。' },
        { en: 'No! It is sunny!', zh: '不对！是晴天！' }
      ],
      notes: [
        '主教材：动画 Peppa Pig《Rainy Day Game》／天气转盘 + 衣物卡',
        '课后练习 W3：天气转盘 + 穿衣 Dress for Weather — 转盘抽天气，说出该穿什么，抽到 rainy 就说 Put on your coat.（练「综合」）',
        '主游戏：家长故意穿错（大晴天穿 coat）让孩子纠正；周四转盘抽天气孩子说穿衣指令',
        '复现：3 月 TPR 指令、6 月衣物与天气',
        '周末生活：出门前完整走一遍穿衣流程',
        '记录三档：天气穿衣 3 轮'
      ]
    },
    {
      id: '2027-06-w4',
      title: '6月 W4 · 按天气给玩偶穿衣',
      enTitle: 'Dress the Doll',
      category: 'm6',
      level: 'Q2 短句→问答',
      age: '约5岁',
      minutes: 20,
      summary: 'It\'s rainy — put on your boots! 玩偶衣柜搭配，天气 + 衣物完整输出。',
      tip: '周四让孩子抽卡并自己说 It\'s sunny, put on your hat!，说不全家长补，不纠正。',
      vocab: [
        { word: 'boots', zh: '雨靴', example: "It's rainy — put on your boots!" },
        { word: 'rainy', zh: '雨天', example: "It's rainy." },
        { word: 'sunny', zh: '晴天', example: "It's sunny." },
        { word: 'hat', zh: '帽子', example: 'Put on your hat!' },
        { word: 'dress', zh: '给……穿衣', example: 'Dress the doll.' }
      ],
      sentences: [
        { en: "It's rainy — put on your boots!", zh: '下雨了——穿上雨靴！' },
        { en: "It's sunny, put on your hat!", zh: '晴天啦，戴上帽子！' },
        { en: 'Dress the doll, please.', zh: '给玩偶穿衣服吧。' }
      ],
      notes: [
        '主教材：玩偶 + 几件小衣服 + 天气卡 + 衣物卡',
        '课后练习 W4：给玩偶穿衣 Dress the Doll — 按天气给玩偶配一套衣服，家长故意配错让孩子纠正（练「会说」）',
        '主游戏：天气转盘 + 衣柜搭配；颜色 + 衣物混合复习',
        '复现：1 月颜色、5 月情绪、2 月数量、6 月天气与衣物',
        '周末生活：雨天真的一起说 It\'s rainy.',
        '月底小展示：抽一张天气卡，给玩偶配一套衣服并说 1–2 句',
        '月底练习：天气穿衣闯关 Weather Quest — 抽 3 张天气卡，连续配 3 套衣服',
        'Q2 里程碑：主动表达喜好与心情，完成 3 轮一问一答'
      ]
    },

    /* ============ Q3 · 7–9 月　问答 → 连句 ============ */
    {
      id: '2027-07-w1',
      title: '7月 W1 · 家具词',
      enTitle: 'Furniture',
      category: 'm7',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'A bed. A table. A chair. 屋子里跑动找家具，复现 2 月玩具词。',
      tip: '全年第一个真台阶的起步周，宁可慢一点。把 ball 放到 chair 上，提前埋下方位的种子。',
      vocab: [
        { word: 'bed', zh: '床', example: 'This is a bed.' },
        { word: 'table', zh: '桌子', example: 'Touch the table!' },
        { word: 'chair', zh: '椅子', example: 'Put it on the table.' },
        { word: 'door', zh: '门', example: 'Touch the door!' },
        { word: 'window', zh: '窗户', example: 'Touch the window!' }
      ],
      sentences: [
        { en: 'This is a bed. This is a table.', zh: '这是床。这是桌子。' },
        { en: 'Touch the table!', zh: '摸摸桌子！' },
        { en: 'Put it on the table.', zh: '把它放在桌子上。' }
      ],
      notes: [
        '主教材：绘本《Rosie\'s Walk》/《Where\'s Spot?》／儿歌 "In and Out" / "Where Is Thumbkin?"／动画 Maisy 找东西集／家具卡 5 张 + 位置卡 in/on/under + 盒子和小球',
        '课后练习 W1：找家具跑动 Find the Furniture — 听指令 Touch the table! 跑去摸，换孩子发令家长跑（练「听懂」）',
        '主游戏：屋里找家具跑动游戏；周四藏一张家具图问 What\'s missing?',
        '复现：2 月玩具词，把 ball 放到 chair 上',
        '周末生活：收拾房间时指认 Put it on the table.',
        '记录三档：听词找家具 5 个'
      ]
    },
    {
      id: '2027-07-w2',
      title: '7月 W2 · 房间词',
      enTitle: 'Rooms at Home',
      category: 'm7',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'The bedroom. The kitchen. 物品卡送回「对的房间」，复现 4 月食物词。',
      tip: '用房子剖面图把房间和物品对应起来，milk → kitchen，让旧词在新场景里回来。',
      vocab: [
        { word: 'bedroom', zh: '卧室', example: 'This is the bedroom.' },
        { word: 'kitchen', zh: '厨房', example: 'Put the milk in the kitchen.' },
        { word: 'bathroom', zh: '浴室', example: 'This is the bathroom.' },
        { word: 'room', zh: '房间', example: 'Which room?' },
        { word: 'milk', zh: '牛奶', example: 'Milk is in the kitchen.' }
      ],
      sentences: [
        { en: 'This is the kitchen.', zh: '这是厨房。' },
        { en: 'Put the milk in the kitchen.', zh: '把牛奶放到厨房里。' },
        { en: 'Good night, bedroom.', zh: '晚安，卧室。' }
      ],
      notes: [
        '主教材：房子剖面图（分 3 间）+ 物品卡／房间词卡',
        '课后练习 W2：房间分类 Which Room? — 把物品卡送回对的房间（床→卧室），放一张说一句（练「听懂」）',
        '主游戏：物品送回房间；周四孩子说房间名、家长放卡，说错就笑着换房间再试',
        '复现：4 月食物词（milk → kitchen）、7 月家具词',
        '周末生活：睡前说 Good night, bedroom.',
        '记录三档：物品分类 5 样'
      ]
    },
    {
      id: '2027-07-w3',
      title: '7月 W3 · in / on / under 与 Where\'s...?',
      enTitle: 'In, On, Under',
      category: 'm7',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      featured: true,
      summary: '全年最需要慢下来的一周：Where\'s the ball? — It\'s in / on / under the box. 三个介词 + 问答。',
      tip: '手偶藏球，动作夸张，全程不翻译，靠位置建立理解。家长故意放错，等孩子喊 "No! Under!"。',
      vocab: [
        { word: 'in', zh: '在……里面', example: "It's in the box." },
        { word: 'on', zh: '在……上面', example: "It's on the table." },
        { word: 'under', zh: '在……下面', example: 'Put the ball under the chair.' },
        { word: 'box', zh: '盒子', example: "It's in the box." },
        { word: "where's", zh: '……在哪里', example: "Where's the ball?" }
      ],
      sentences: [
        { en: "Where's the ball? — It's in the box.", zh: '球在哪儿？——在盒子里。' },
        { en: "It's on the table. / It's under the chair.", zh: '在桌子上。／在椅子下面。' },
        { en: 'Put the ball under the chair.', zh: '把球放到椅子下面。' },
        { en: 'In, on, under — Where\'s the ball?', zh: '里面、上面、下面——球在哪儿？' }
      ],
      notes: [
        '主教材：绘本《Rosie\'s Walk》找介词／儿歌 "In and Out"／一只袜子手偶 + 一个球 + 一个盒子',
        '课后练习 W3：介词指令卡 In / On / Under — 按指令 Put the ball in the box. 摆位，动作夸张不翻译（练「听懂」）',
        '主游戏：手偶藏球，三个位置各重复整句 2 遍；周四家长故意放错引导孩子喊 No! Under!',
        '复现：3 月 TPR（Put the ball under the chair）、7 月家具词',
        '周末生活：藏一件东西让全家找，边找边说',
        '记录三档：介词指令 3 个；只说 under 也达标',
        '若一周内还不稳：直接用 8 月第 5 周机动周只玩藏物游戏，不推新内容'
      ]
    },
    {
      id: '2027-07-w4',
      title: '7月 W4 · 藏物游戏 Where\'s...?',
      enTitle: 'Hide & Find',
      category: 'm7',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: '孩子藏、家长找，孩子说位置：It\'s under the table! 复现 1–6 月全部名词。',
      tip: '藏物练习天然复现所有旧词。可加 i+1 补 behind / next to，但仅作听力，不要求说。',
      vocab: [
        { word: 'under', zh: '在……下面', example: "It's under the table!" },
        { word: 'behind', zh: '在……后面（听力）', example: 'Behind the door.' },
        { word: 'next to', zh: '在……旁边（听力）', example: 'Next to the bed.' },
        { word: 'table', zh: '桌子', example: "It's under the table." },
        { word: 'bed', zh: '床', example: "It's under the bed!" }
      ],
      sentences: [
        { en: "Where's the ball? — It's under the table!", zh: '球在哪儿？——在桌子下面！' },
        { en: 'Your turn! You hide it, I look for it.', zh: '轮到你！你藏，我来找。' },
        { en: 'Yes! It\'s under the bed.', zh: '对！它在床底下。' }
      ],
      notes: [
        '主教材：手偶 + 小球 + 1–6 月玩具与动物玩偶',
        '课后练习 W4：藏物游戏记录 Hide & Find — 藏一件玩具，找到后引导说 It\'s under the bed.，只说 under 也达标（练「会说」）',
        '主游戏：孩子藏家长找（故意找不到）；周三可加 behind / next to 仅听力',
        '复现：1–6 月所有名词全都可以拿来「藏」',
        '周末生活：找钥匙、找遥控器的真实场景练位置',
        '月底小展示：手偶演「找东西」一问一答，照五环节走一遍（热身—输入—操练—输出—收尾）',
        '月底练习：介词小测 Position Check — 手偶问 Where\'s the ball?，一问一答 3 轮，记三档',
        'Q3 里程碑预告：会用 in / on / under 描述位置，能排出 3 步日常顺序'
      ]
    },

    /* ============ 8 月 · 日常生活 ============ */
    {
      id: '2027-08-w1',
      title: '8月 W1 · 日常动词',
      enTitle: 'Wake Up, Eat, Wash, Sleep',
      category: 'm8',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'Wake up! Eat. Wash. Sleep. 图片排一天，边说边演动作，复现 6 月穿衣指令。',
      tip: '第二个台阶：先从孩子每天真实经历的四件事入手，图片排序 + 动作表演，不做纸面作业。',
      vocab: [
        { word: 'wake up', zh: '起床', example: 'Wake up!' },
        { word: 'eat', zh: '吃', example: 'Eat your breakfast.' },
        { word: 'wash', zh: '洗', example: 'Wash your hands.' },
        { word: 'sleep', zh: '睡觉', example: 'Good night, sleep!' },
        { word: 'my day', zh: '我的一天', example: 'This is my day.' }
      ],
      sentences: [
        { en: 'Wake up! Eat. Wash. Sleep.', zh: '起床！吃饭。洗漱。睡觉。' },
        { en: 'Wash! Sleep!', zh: '洗漱！睡觉！' },
        { en: 'Put on your shoes.', zh: '穿上你的鞋子。' }
      ],
      notes: [
        '主教材：绘本 Maisy 系列《Maisy\'s Morning》／儿歌 "This Is the Way We..."／动画 Maisy 日常集／日常动作序列卡',
        '课后练习 W1：一天顺序贴纸 My Day — 起床/吃饭/洗漱/睡觉按顺序贴好，边贴边说（练「听懂」）',
        '主游戏：图片排一天演动作；周四孩子说词家长演，换孩子当指挥',
        '复现：6 月 Put on your...',
        '周末生活：早上真的说 Wake up!，晚上说 Sleep!',
        '记录三档：听词演动作 4 个'
      ]
    },
    {
      id: '2027-08-w2',
      title: '8月 W2 · 洗漱穿衣步骤',
      enTitle: 'Brush & Dress',
      category: 'm8',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'Brush my teeth. Get dressed. 洗漱台前实景 TPR，步骤卡排 2–3 步。',
      tip: '把英语直接挂在洗漱台前的真实动作上，早晚各说一次，不追问、不要求复述。',
      vocab: [
        { word: 'brush my teeth', zh: '刷牙', example: 'Brush my teeth!' },
        { word: 'get dressed', zh: '穿衣服', example: 'Get dressed!' },
        { word: 'teeth', zh: '牙齿', example: 'Brush your teeth.' },
        { word: 'hands', zh: '手', example: 'Wash your hands.' },
        { word: 'face', zh: '脸', example: 'Wash your face.' }
      ],
      sentences: [
        { en: 'Brush my teeth!', zh: '刷牙！' },
        { en: 'Get dressed!', zh: '穿衣服！' },
        { en: 'This is the way we brush our teeth.', zh: '我们就是这样刷牙的。' }
      ],
      notes: [
        '主教材：儿歌 "This Is the Way We..."／洗漱步骤卡 3 张',
        '课后练习 W2：洗漱步骤卡 Brush & Dress — 刷牙/穿衣步骤排成 2–3 步，排对后一起说 Brush my teeth! 并做动作（练「综合」）',
        '主游戏：洗漱台实景 TPR；周四孩子发指令家长做，孩子检查',
        '复现：3 月身体词 teeth / hands / face',
        '周末生活：早晚各说一次，不追问',
        '记录三档：步骤卡排 3 步'
      ]
    },
    {
      id: '2027-08-w3',
      title: '8月 W3 · I\'m eating 进行时',
      enTitle: "I'm ...ing",
      category: 'm8',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'I\'m eating. I\'m washing. 进行时整体输入，家长做动作孩子猜 You\'re eating!',
      tip: '进行时只作整体语块输入，不讲语法。孩子说 eating 就算对，拍视频当「解说员」更有兴趣。',
      vocab: [
        { word: 'eating', zh: '正在吃', example: "I'm eating." },
        { word: 'washing', zh: '正在洗', example: "I'm washing." },
        { word: 'jumping', zh: '正在跳', example: "You're jumping!" },
        { word: 'sleeping', zh: '正在睡', example: 'The baby is sleeping.' },
        { word: 'drinking', zh: '正在喝', example: "I'm drinking milk." }
      ],
      sentences: [
        { en: "I'm eating. / I'm washing.", zh: '我正在吃。／我正在洗。' },
        { en: "You're eating!", zh: '你正在吃！' },
        { en: "I'm eating rice.", zh: '我正在吃米饭。' }
      ],
      notes: [
        '主教材：动作卡 + 手机（拍小视频当解说员）',
        '课后练习 W3：动作猜卡 I\'m ...ing — 抽动作卡表演，孩子猜并说 You\'re eating!，不纠语法，说 eating 就对（练「会说」）',
        '主游戏：家长做动作孩子猜；孩子做动作说 I\'m eating.',
        '复现：4 月食物、6 月衣物、8 月日常动词',
        '周末生活：吃饭时说 I\'m eating rice.',
        '记录三档：动作猜卡 4 个'
      ]
    },
    {
      id: '2027-08-w4',
      title: '8月 W4 · First... then... 顺序',
      enTitle: 'First... Then...',
      category: 'm8',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'First I wash, then I eat. 3 张图排序并连起来说，句子开始变长。',
      tip: '手指第一步、第二步，顺序排对就达标，句子不完整不纠正；first / second 只作听力。',
      vocab: [
        { word: 'first', zh: '首先', example: 'First I wash.' },
        { word: 'then', zh: '然后', example: 'Then I eat.' },
        { word: 'wash', zh: '洗', example: 'First I wash, then I eat.' },
        { word: 'eat', zh: '吃', example: 'Then I eat.' },
        { word: 'sleep', zh: '睡', example: 'Then I sleep.' }
      ],
      sentences: [
        { en: 'First I wash, then I eat.', zh: '我先洗漱，然后吃饭。' },
        { en: 'First... then...', zh: '首先……然后……' },
        { en: 'First I eat, then I sleep.', zh: '我先吃饭，然后睡觉。' }
      ],
      notes: [
        '主教材：3 张日常动作图 + 日常顺序拼图 6 张',
        '课后练习 W4：First Then 排序 — 抽 3 张动作卡排顺序，家长示范 First I wash, then I eat.，孩子接（练「会说」）',
        '主游戏：3 张图排序并连起来说；周四孩子排序并说 First... then...，说不全家长起头',
        '复现：2 月数字（first, second, third 只作听力）、8 月日常动作',
        '周末生活：睡前回顾今天 First... then...',
        '月底小展示：用 3 张日常图排顺序并说 2–3 句；顺序对就达标',
        '月底练习：日常顺序拼图 Routine Puzzle — 6 张卡排成完整一天，排对 3 步以上即达标，允许中英混说',
        '机动周（8 月第 5 周）：7 月方位介词若还不稳，这一周只玩藏物游戏，不推 9 月新内容'
      ]
    },

    /* ============ 9 月 · 交通与出行 ============ */
    {
      id: '2027-09-w1',
      title: '9月 W1 · 交通工具',
      enTitle: 'Cars, Buses & Planes',
      category: 'm9',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'A bus. A train. A plane. 高兴趣主题，开启半年大复现，复现颜色。',
      tip: '孩子对车、飞机兴趣高，正好用来把数字、颜色、动物、方位全部捞回来。',
      vocab: [
        { word: 'car', zh: '小汽车', example: 'A red car.' },
        { word: 'bus', zh: '公交车', example: 'A bus! A red bus!' },
        { word: 'bike', zh: '自行车', example: 'A bike.' },
        { word: 'train', zh: '火车', example: 'A train.' },
        { word: 'plane', zh: '飞机', example: 'A plane.' }
      ],
      sentences: [
        { en: 'A bus! A train! A plane!', zh: '一辆公交车！一列火车！一架飞机！' },
        { en: 'Look! A red bus!', zh: '看！一辆红色公交车！' },
        { en: "What's missing?", zh: '少了哪一辆？' }
      ],
      notes: [
        '主教材：绘本《Freight Train》（Donald Crews）或《The Wheels on the Bus》绘本版／儿歌 "The Wheels on the Bus"／动画 Peppa Pig《The New Car》／交通工具卡 5 张 + 路线图',
        '课后练习 W1：交通工具涂色 Colour the Transport — 听指令 Colour the bus red.，练词 + 颜色（练「听懂」）',
        '主游戏：玩具车排队、听引擎声辨车；周四藏一辆车问 What\'s missing?',
        '复现：1 月颜色、1–8 月旧词',
        '周末生活：路上看到真的车就指一下 Look! A bus!',
        '记录三档：听词找车 + 涂色'
      ]
    },
    {
      id: '2027-09-w2',
      title: '9月 W2 · Go! Stop! Turn!',
      enTitle: 'Go, Stop, Turn',
      category: 'm9',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: '红绿灯游戏：绿灯 Go! 跑、红灯 Stop! 定住，与真实过马路结合。',
      tip: '把 Stop! 和真实过马路的安全动作绑定，孩子记得最牢；复现 3 月 jump / turn around。',
      vocab: [
        { word: 'go', zh: '走／开', example: 'Go! Go! Go!' },
        { word: 'stop', zh: '停', example: 'Stop!' },
        { word: 'turn', zh: '转弯', example: 'Turn!' },
        { word: 'walk', zh: '走', example: 'Walk! Walk!' },
        { word: 'green / red', zh: '绿灯／红灯', example: 'Green light, go! Red light, stop!' }
      ],
      sentences: [
        { en: 'Go! Stop! Turn! Walk!', zh: '走！停！转弯！步行！' },
        { en: 'Green light, go! Red light, stop!', zh: '绿灯行！红灯停！' },
        { en: 'The wheels on the bus go round and round.', zh: '公交车的轮子转呀转。' }
      ],
      notes: [
        '主教材：红绿两张卡／儿歌 "The Wheels on the Bus"',
        '课后练习 W2：红绿灯游戏 Go! Stop! — 举绿灯跑、举红灯定住，与真实过马路结合（练「听懂」）',
        '主游戏：连续指令越喊越快；周四孩子当红绿灯发 Go! Stop! 家长照做',
        '复现：3 月 jump / turn around',
        '周末生活：过马路时说 Stop! 与真实安全动作结合',
        '记录三档：指令游戏 4 个'
      ]
    },
    {
      id: '2027-09-w3',
      title: '9月 W3 · Let\'s go by bus',
      enTitle: "Let's Go By...",
      category: 'm9',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: '提议句型：Let\'s go by bus! 玩偶买票上车，复现 5 月 How are you? 问候。',
      tip: '让孩子替玩偶选交通工具并提议，家长「配合演出」立刻出发，输出就自然发生了。',
      vocab: [
        { word: "let's", zh: '让我们', example: "Let's go by bus!" },
        { word: 'by', zh: '乘坐（方式）', example: 'by car / by bus' },
        { word: 'bus', zh: '公交车', example: "Let's go by bus." },
        { word: 'ticket', zh: '车票', example: 'A ticket, please.' },
        { word: 'train', zh: '火车', example: "Let's go by train." }
      ],
      sentences: [
        { en: "Let's go by bus!", zh: '我们坐公交车去吧！' },
        { en: "Let's go by car.", zh: '我们开车去吧。' },
        { en: 'How are you? — I\'m happy!', zh: '你好吗？——我很开心！' }
      ],
      notes: [
        '主教材：玩偶 + 交通工具卡 + 自制车票',
        '课后练习 W3：选择出行卡 Let\'s Go By... — 玩偶要出门，孩子替它选交通工具并说 Let\'s go by bus.（练「会说」）',
        '主游戏：买票上车角色扮演，玩偶排队、买票、上车',
        '复现：5 月 How are you? 上车问候、9 月交通工具',
        '周末生活：出门前说 Let\'s go by car.',
        '记录三档：选择卡 3 轮'
      ]
    },
    {
      id: '2027-09-w4',
      title: '9月 W4 · 路线游戏与半年复现',
      enTitle: 'Route Game & Review',
      category: 'm9',
      level: 'Q3 问答→连句',
      age: '5-5.3岁',
      minutes: 20,
      summary: 'The car is under the bridge! 地上贴路线图，玩具车开过颜色站、数字站、动物站。',
      tip: '每站捞回一个旧主题，把 1–8 月词放在一张地图上，是全年最热闹的一次大复现。',
      vocab: [
        { word: 'bridge', zh: '桥', example: 'The car is under the bridge!' },
        { word: 'station', zh: '站', example: "It's at the number station!" },
        { word: 'colour station', zh: '颜色站', example: 'A red station.' },
        { word: 'number station', zh: '数字站', example: 'Station three!' },
        { word: 'animal station', zh: '动物站', example: 'A brown dog!' }
      ],
      sentences: [
        { en: 'The car is under the bridge!', zh: '小汽车在桥下面！' },
        { en: "Go! Stop! It's at the number station!", zh: '开！停！到数字站啦！' },
        { en: 'The car is on the red station.', zh: '小汽车在红色站上。' }
      ],
      notes: [
        '主教材：地上贴纸路线图（颜色站 / 数字站 / 动物站）+ 玩具车',
        '课后练习 W4：玩具车路线 Route Game — 车开过各站，每到一站说一个旧词，回捞 1–8 月（练「综合」）',
        '主游戏：一路复现 1–8 月词；周四孩子指挥车开 Go! Stop!',
        '复现：数字、颜色、1 月动物、7 月方位 in/on/under',
        '周末生活：画一张自己的路线图，边走边说',
        '月底小展示：用玩具车跑完一条路线，途中说出 3 个旧词即可',
        '月底练习：交通工具分类 Sort the Transport — 按「天上飞/地上跑」分两栏，边贴边说词',
        'Q3 里程碑：会用 in / on / under 描述位置，能排出 3 步日常顺序'
      ]
    },

    /* ============ Q4 · 10–12 月　描述 → 连贯表达 ============ */
    {
      id: '2027-10-w1',
      title: '10月 W1 · 植物词',
      enTitle: 'Trees, Flowers & Leaves',
      category: 'm10',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'A tree. A flower. A leaf. 从「是什么」走向「什么样」，捡叶子做分类贴画。',
      tip: '户外寻物是 5 岁孩子专注最久的活动，放满 20 分钟也没问题。贴一片说一个词，不写字。',
      vocab: [
        { word: 'tree', zh: '树', example: 'A tree.' },
        { word: 'flower', zh: '花', example: 'A flower.' },
        { word: 'grass', zh: '草', example: 'Green grass.' },
        { word: 'leaf', zh: '叶子', example: 'A green leaf.' },
        { word: 'green', zh: '绿色', example: 'A green leaf.' }
      ],
      sentences: [
        { en: 'A tree. A flower. A leaf.', zh: '一棵树。一朵花。一片叶子。' },
        { en: 'Find a leaf!', zh: '找一片叶子！' },
        { en: "What's this? — A tree!", zh: '这是什么？——一棵树！' }
      ],
      notes: [
        '主教材：绘本《The Tiny Seed》或《A Tree Is Nice》／儿歌 "Mr. Golden Sun" / "Twinkle Twinkle Little Star"／动画 Maisy 户外集／自然物卡 + big/small 对照卡',
        '课后练习 W1：树叶剪贴 Leaf Collage — 捡来的叶子贴成一幅画，贴一片说 a green leaf（练「听懂」）',
        '主游戏：小区找物 Find a leaf!；捡叶子做分类贴画',
        '复现：1 月颜色 a green leaf、2 月数量',
        '周末生活：小区里找 3 样植物',
        '记录三档：找 3 样植物 + 说词'
      ]
    },
    {
      id: '2027-10-w2',
      title: '10月 W2 · 天空词',
      enTitle: 'Sun, Moon & Stars',
      category: 'm10',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'The sun. The moon. A star. 白天/夜晚图片分类，复现 6 月天气 sunny / cloudy。',
      tip: '晚上看窗外说一句 I see the moon!，把英语留在真实的生活瞬间里。',
      vocab: [
        { word: 'sun', zh: '太阳', example: 'The sun is in the day.' },
        { word: 'moon', zh: '月亮', example: 'I see the moon!' },
        { word: 'star', zh: '星星', example: 'A star at night.' },
        { word: 'cloud', zh: '云', example: 'A white cloud.' },
        { word: 'night', zh: '夜晚', example: 'The moon is at night.' }
      ],
      sentences: [
        { en: 'The sun. The moon. A star.', zh: '太阳。月亮。一颗星星。' },
        { en: 'Put the sun in the day.', zh: '把太阳放到白天。' },
        { en: 'I see the moon!', zh: '我看见月亮了！' }
      ],
      notes: [
        '主教材：儿歌 "Twinkle Twinkle Little Star"／白天夜晚分类纸 + 天空图涂色页',
        '课后练习 W2：白天黑夜分类 Day & Night — 把太阳/月亮/星星/云分到白天或黑夜，说 The sun is in the day.（练「听懂」）',
        '主游戏：白天/夜晚分类；唱 Twinkle Twinkle',
        '复现：6 月天气 sunny / cloudy、1 月颜色',
        '周末生活：晚上看窗外说 I see the moon!；睡前看夜空说一句',
        '记录三档：白天黑夜分类'
      ]
    },
    {
      id: '2027-10-w3',
      title: '10月 W3 · big / small 与 I see...',
      enTitle: 'Big & Small',
      category: 'm10',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'I see a big tree! 形容词入门，双臂张开 vs 两指捏，从「是什么」到「什么样」。',
      tip: '用身体幅度表达大小，再连成观察句。孩子说 "Big!" 也算对，家长自然接成整句。',
      vocab: [
        { word: 'big', zh: '大的', example: 'I see a big tree!' },
        { word: 'small', zh: '小的', example: 'A small leaf.' },
        { word: 'I see', zh: '我看见', example: 'I see a big tree.' },
        { word: 'tree', zh: '树', example: 'A big tree.' },
        { word: 'flowers', zh: '花（复数）', example: 'Two small flowers.' }
      ],
      sentences: [
        { en: 'I see a big tree!', zh: '我看见一棵大树！' },
        { en: 'Find something big!', zh: '找一个大的东西！' },
        { en: 'Two small flowers.', zh: '两朵小花。' }
      ],
      notes: [
        '主教材：自然绘本 + 户外寻物清单（画图不写字）',
        '课后练习 W3：大小找一找 Big or Small — 家里找 3 个大的、3 个小的，找到一起说 A big tree!（练「综合」）',
        '主游戏：找「大的」「小的」各 3 样；户外寻物清单打卡',
        '复现：2 月数量 two small flowers、10 月植物词',
        '周末生活：公园里找大小对照物',
        '记录三档：大小找一找 3 组'
      ]
    },
    {
      id: '2027-10-w4',
      title: '10月 W4 · and 连句',
      enTitle: 'I See... And...',
      category: 'm10',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'I see a big tree and a small leaf. 两句合并，开始连句，复现 7 月 under the tree。',
      tip: '手指两样东西，先说一句再说一句，再用 and 接起来；孩子说 2 句分开的也完全达标。',
      vocab: [
        { word: 'and', zh: '和／并且', example: 'A big tree and a small leaf.' },
        { word: 'big', zh: '大的', example: 'I see a big tree.' },
        { word: 'small', zh: '小的', example: 'I see a small leaf.' },
        { word: 'under', zh: '在……下面', example: 'Under the tree.' },
        { word: 'nature', zh: '大自然', example: 'My nature finds.' }
      ],
      sentences: [
        { en: 'I see a big tree and a small leaf.', zh: '我看见一棵大树和一片小叶子。' },
        { en: 'I see a big tree. I see a small leaf.', zh: '我看见一棵大树。我看见一片小叶子。' },
        { en: 'The flower is under the tree.', zh: '花在树底下。' }
      ],
      notes: [
        '主教材：户外寻物清单 + 3 样捡到的自然物',
        '课后练习 W4：户外寻物清单 Nature Hunt — 按清单（画图不写字）在户外找自然物，找到说 I see a big tree.（练「综合」）',
        '主游戏：户外寻宝，家长说连句孩子指两样；捡 3 样回来摆着说',
        '复现：7 月介词 under the tree、10 月 big/small',
        '周末生活：公园里完整玩一次寻物 + 连句',
        '月底小展示：拿 3 样捡到的自然物，各说一句带形容词的话',
        '月底练习：自然观察记录 My Nature Finds — 3 样实物各说一句 It\'s big / small.'
      ]
    },

    /* ============ 11 月 · 故事与描述 ============ */
    {
      id: '2027-11-w1',
      title: '11月 W1 · 动物故事复现',
      enTitle: 'Animal Stories Revisit',
      category: 'm11',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'The rabbit can run! 重读 1 月动物绘本找旧词，不加新词，复现 can。',
      tip: '用旧绘本做「找词」游戏，孩子会发现自己一年前学的东西都还在，成就感很强。',
      vocab: [
        { word: 'rabbit', zh: '兔子', example: 'The rabbit can run!' },
        { word: 'bird', zh: '鸟', example: 'A bird can fly.' },
        { word: 'run', zh: '跑', example: 'The rabbit can run!' },
        { word: 'fly', zh: '飞', example: 'A bird can fly.' },
        { word: 'story', zh: '故事', example: 'An animal story.' }
      ],
      sentences: [
        { en: 'The rabbit can run!', zh: '兔子会跑！' },
        { en: 'A bird can fly.', zh: '小鸟会飞。' },
        { en: 'Find the rabbit!', zh: '找到兔子！' }
      ],
      notes: [
        '主教材：绘本《Rosie\'s Walk》或无字书（如《Tuesday》）／儿歌 "The Bear Went Over the Mountain"／动画 Maisy 故事集／故事排序卡 4 幅 + 角色地点卡',
        '课后练习 W1：旧绘本找词 Word Hunt — 重读 1 月动物绘本，家长说 Find the rabbit! 孩子指图，复现 can（练「听懂」）',
        '主游戏：重读旧绘本找词；给动物排故事线边排边复述',
        '复现：1 月 A bird can fly.、全年动物词',
        '周末生活：挑一本最爱的旧绘本再读一次',
        '记录三档：旧绘本找词 5 个'
      ]
    },
    {
      id: '2027-11-w2',
      title: '11月 W2 · 角色与地点',
      enTitle: 'Who Lives Where?',
      category: 'm11',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'A boy. A girl. A house. A forest. 给人物找家，说出 The boy is in the house.',
      tip: '角色卡 + 地点卡配对，把 7 月房间家具和方位自然带进故事里。',
      vocab: [
        { word: 'boy', zh: '男孩', example: 'The boy is in the house.' },
        { word: 'girl', zh: '女孩', example: 'The girl is in the forest.' },
        { word: 'house', zh: '房子', example: 'A boy. A house.' },
        { word: 'forest', zh: '森林', example: 'In the forest.' },
        { word: 'lives', zh: '住在', example: 'Where does the boy live?' }
      ],
      sentences: [
        { en: 'A boy. A girl. A house. A forest.', zh: '一个男孩。一个女孩。一座房子。一片森林。' },
        { en: 'Where does the boy live?', zh: '男孩住在哪里？' },
        { en: 'The boy is in the house.', zh: '男孩在房子里。' }
      ],
      notes: [
        '主教材：故事排序卡 + 角色卡 + 地点卡',
        '课后练习 W2：角色地点配对 Who Lives Where? — 给人物/动物找家，配一个说一句 The boy is in the house.（练「综合」）',
        '主游戏：故事拼图；用玩偶编一个「谁住在哪」',
        '复现：7 月房间与家具、in / on / under',
        '周末生活：用玩偶编一个「谁住在哪」的小故事',
        '记录三档：角色地点配对'
      ]
    },
    {
      id: '2027-11-w3',
      title: '11月 W3 · fast / slow 描述词',
      enTitle: 'Fast & Slow',
      category: 'm11',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: 'A fast rabbit. A slow turtle. 快慢赛跑 + 给动物贴形容词卡，复现 big / small。',
      tip: '快慢赛跑边说边变速，把形容词和真实动作绑定；1 月动作词也会顺势回来。',
      vocab: [
        { word: 'fast', zh: '快的', example: 'A fast rabbit.' },
        { word: 'slow', zh: '慢的', example: 'A slow turtle.' },
        { word: 'rabbit', zh: '兔子', example: 'Rabbit is fast.' },
        { word: 'turtle', zh: '乌龟', example: 'Turtle is slow.' },
        { word: 'small', zh: '小的', example: 'A small turtle.' }
      ],
      sentences: [
        { en: 'A fast rabbit. A slow turtle.', zh: '一只快的兔子。一只慢的乌龟。' },
        { en: 'Rabbit is fast. Turtle is slow.', zh: '兔子快，乌龟慢。' },
        { en: 'Fast! Slow!', zh: '快！慢！' }
      ],
      notes: [
        '主教材：动物卡 + fast / slow 标签卡',
        '课后练习 W3：快慢配对 Fast or Slow — 给动物贴 fast/slow 标签，兔子→fast、乌龟→slow，复现 big/small（练「综合」）',
        '主游戏：快慢赛跑演示；周四孩子说 A fast rabbit!，说不全说 fast 也对',
        '复现：10 月 big / small、1 月动作词',
        '周末生活：看动画聊一句谁快谁慢',
        '记录三档：快慢配对'
      ]
    },
    {
      id: '2027-11-w4',
      title: '11月 W4 · 看图排序讲故事',
      enTitle: 'Tell a Story',
      category: 'm11',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      featured: true,
      summary: 'First... then... The end. 4 幅图讲 3–4 句，全年最重要的一次输出观察。',
      tip: '允许中英混说、允许看图提示，只夸不纠。这是「从句子到小段落」的收口，愿意讲就是成功。',
      vocab: [
        { word: 'first', zh: '首先', example: 'First, the rabbit can run.' },
        { word: 'then', zh: '然后', example: 'Then, the bird can fly.' },
        { word: 'the end', zh: '讲完啦', example: 'The end!' },
        { word: 'picture', zh: '图画', example: 'Look at the picture.' },
        { word: 'story', zh: '故事', example: 'My little story.' }
      ],
      sentences: [
        { en: 'First... then... The end.', zh: '首先……然后……故事讲完啦。' },
        { en: 'First, a fast rabbit. Then, a big tree.', zh: '先是一只快兔子，然后是一棵大树。' },
        { en: 'The end! Well done!', zh: '讲完啦！真棒！' }
      ],
      notes: [
        '主教材：4 张故事图（起承转合）+ 手机录制',
        '课后练习 W4：看图排序讲故事 Story Order — 4 幅图排顺序，家长起头孩子接 First... then... The end.，允许中英混说（练「会说」）',
        '主游戏：打乱 4 图家长念孩子排；周四孩子独立讲 4 图',
        '复现：8 月顺序词、全年动物 + 形容词 + 方位',
        '周末生活：录一段 1 分钟「讲故事」视频留档',
        '月底小展示：4 幅图讲 3–4 句，这是全年最重要的一次输出观察，只夸不纠',
        '月底练习：我的小故事 My Little Story — 用 4 幅图讲完整小故事并录 1 分钟',
        '机动周（11 月第 5 周）：为 12 月小展示挑主题、选 4 张图、排顺序，留一点即兴'
      ]
    },

    /* ============ 12 月 · 全年复习与表达 ============ */
    {
      id: '2027-12-w1',
      title: '12月 W1 · 回捞动物 / 颜色 / 数字',
      enTitle: 'Recall: Animals, Colours, Numbers',
      category: 'm12',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: '不新增任何词与句型：动物 / 颜色 / 数字三类卡打乱快闪，回捞 1–2 月。',
      tip: '12 月不赶进度，只把散落的词连成孩子自己的表达。孩子点卡、指、数都算参与。',
      vocab: [
        { word: 'dog', zh: '狗', example: "It's a dog." },
        { word: 'red', zh: '红色', example: 'Red cars!' },
        { word: 'three', zh: '三', example: 'Three cars!' },
        { word: 'cat', zh: '猫', example: "It's a cat." },
        { word: 'how many', zh: '多少', example: 'How many red cars?' }
      ],
      sentences: [
        { en: "It's a dog. Three cars!", zh: '它是一只狗。三辆车！' },
        { en: 'How many red cars?', zh: '有几辆红色的车？' },
        { en: "It's a brown dog.", zh: '它是一只棕色的狗。' }
      ],
      notes: [
        '主教材：全年自制图卡全混合（不新增任何教材）／孩子自己点歌，重放全年最爱',
        '课后练习 W1：三主题混卡大挑战 Mix & Recall — 动物/颜色/数字卡混在一起，指一张问一句，回捞 1–2 月（练「综合」）',
        '主游戏：三类卡打乱逐张快闪，快问快答；周四孩子点卡自己说',
        '复现：1–2 月 It\'s a... / How many...?',
        '周末生活：数一数家里的红色东西',
        '记录三档：大挑战 10 张'
      ]
    },
    {
      id: '2027-12-w2',
      title: '12月 W2 · 回捞食物 / 玩具 / 身体',
      enTitle: 'Recall: Food, Toys, Body',
      category: 'm12',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: '购物袋分类 + Simon Says，回捞 2–4 月，复现 I like... / I have...。',
      tip: '「购物袋分类」把 3 个主题混在一起，孩子边投袋边说句子，是自然的综合输出。',
      vocab: [
        { word: 'apples', zh: '苹果', example: 'I like apples.' },
        { word: 'cars', zh: '小汽车', example: 'I have two cars.' },
        { word: 'nose', zh: '鼻子', example: 'Touch your nose!' },
        { word: 'like', zh: '喜欢', example: 'I like apples.' },
        { word: 'have', zh: '有', example: 'I have two cars.' }
      ],
      sentences: [
        { en: 'I like apples. I have two cars.', zh: '我喜欢苹果。我有两辆小汽车。' },
        { en: 'Simon Says, touch your nose!', zh: '西蒙说，摸摸你的鼻子！' },
        { en: 'Put the food in the bag.', zh: '把食物放进袋子里。' }
      ],
      notes: [
        '主教材：三个纸袋 + 混合图卡 + Simon Says 指令卡',
        '课后练习 W2：购物袋分类 Shopping Sort — 把食物/玩具/身体卡分装进三个袋子，分类时复现 I like... / I have...（练「综合」）',
        '主游戏：购物袋分类；周三 Simon Says 复现身体指令',
        '复现：2–4 月 I like... / I have... / Touch your...',
        '周末生活：一起做水果拼盘，边做边说',
        '记录三档：分类 + 表达'
      ]
    },
    {
      id: '2027-12-w3',
      title: '12月 W3 · 三站闯关',
      enTitle: 'Review Stations',
      category: 'm12',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: '指令接龙 → 藏物 → 天气穿衣，三站连续过，复现 Where\'s...? / I\'m... / I see...',
      tip: '过一站贴一颗星，把全年贴墙的句子读一遍。对照 1 月与 11 月的录音，比打分更直观。',
      vocab: [
        { word: "where's", zh: '在哪里', example: "Where's the ball?" },
        { word: 'under', zh: '在……下面', example: "It's under the table." },
        { word: 'eating', zh: '正在吃', example: "I'm eating." },
        { word: 'see', zh: '看见', example: 'I see a big tree.' },
        { word: 'sunny', zh: '晴天', example: "It's sunny. Put on your hat!" }
      ],
      sentences: [
        { en: "Where's the ball? — It's under the table.", zh: '球在哪儿？——在桌子下面。' },
        { en: "I'm eating. / I see a big tree.", zh: '我正在吃。／我看见一棵大树。' },
        { en: "It's sunny. Put on your hat!", zh: '天晴了，戴上帽子！' }
      ],
      notes: [
        '主教材：三站闯关卡 + 小展示节目单（画图不写字）+ 贴星',
        '课后练习 W3：三站闯关 Review Stations — 指令接龙 → 藏物 → 天气穿衣，过一站贴一颗星，回捞 5–11 月（练「综合」）',
        '主游戏：摆三个站点连续过；周四三站连过贴三颗星',
        '复现：5–11 月 Where\'s...? / I\'m... / I see... / It\'s...',
        '周末生活：把全年贴墙的句子读一遍',
        '记录三档：三站连过'
      ]
    },
    {
      id: '2027-12-w4',
      title: '12月 W4 · 英语小展示 Show Time',
      enTitle: 'Show Time!',
      category: 'm12',
      level: 'Q4 描述→连贯表达',
      age: '5.3-5.5岁',
      minutes: 20,
      summary: '玩偶故事 / 绘本复述 / 家庭演出，孩子自己选一个主题，录 2 分钟视频与 1 月对照。',
      tip: '只夸不纠，全家当观众鼓掌。年底整理「今年孩子主动说过的句子」清单，不写「还有哪些没学会」。',
      vocab: [
        { word: 'show time', zh: '表演时间', example: 'Show Time!' },
        { word: 'story', zh: '故事', example: 'My story.' },
        { word: 'star', zh: '星星', example: "Here's your star!" },
        { word: 'well done', zh: '做得好', example: 'Well done!' },
        { word: 'thank you', zh: '谢谢', example: 'Thank you!' }
      ],
      sentences: [
        { en: 'Show Time!', zh: '表演开始啦！' },
        { en: 'Well done! High five!', zh: '做得好！击掌！' },
        { en: "First... then... The end. Thank you!", zh: '首先……然后……讲完啦，谢谢！' }
      ],
      notes: [
        '主教材：全年自制图卡 + 玩偶 + 绘本 + 手机录制',
        '课后练习 W4：英语小展示 Show Time — 玩偶故事 / 绘本复述 / 家庭演出，孩子自己选，录 2 分钟视频与 1 月对照，只夸不纠（练「会说」）',
        '主游戏：周一让孩子自己选主题；周二准备道具、选 4 张图排顺序；周三排练一遍留点即兴；周四正式展示',
        '复现：全年 12 个月所有目标句型，孩子自己选用哪一句都行',
        '周末生活：整理「今年孩子主动说过的句子」清单（家长代笔、孩子贴星），写进下一年计划的起点',
        'Q4 里程碑：看图讲 3–4 句，完成一次自愿的英语小展示',
        '分龄提示：5 岁半可开始字母形状认读与首音听辨游戏，仍不教拼读规则；全年不教拼读、不描红抄写、不背词表'
      ]
    }
  ]
});
