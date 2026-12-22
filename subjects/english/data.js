window.registerSubject('english', {
  name: '英语',
  en: 'English',
  description: '从自然拼读起步，循序渐进覆盖词汇、口语、句型、儿歌与绘本共读。',
  categories: [
    { id: 'phonics', name: '自然拼读', en: 'Phonics', color: '#f2724c' },
    { id: 'vocabulary', name: '主题词汇', en: 'Vocabulary', color: '#2aa89b' },
    { id: 'speaking', name: '日常口语', en: 'Daily English', color: '#6b7cf6' },
    { id: 'grammar', name: '句型语法', en: 'Grammar', color: '#e09835' },
    { id: 'songs', name: '儿歌韵律', en: 'Songs & Chants', color: '#d96b9b' },
    { id: 'reading', name: '绘本阅读', en: 'Reading', color: '#54a96b' }
  ],
  lessons: [
    {
      id: 'alphabet-sounds',
      title: '字母与常见首音',
      enTitle: 'Alphabet & Letter Sounds',
      category: 'phonics',
      level: '入门',
      age: '4-6岁',
      minutes: 12,
      summary: '26 个字母的名称与最常见发音，用「A is for apple」建立字母和单词的联系。',
      tip: '不必一次学完 26 个字母，每天挑 3–5 个，重点读准「音」而不是只背「名」。',
      vocab: [
        { word: 'Aa', ipa: '/æ/', zh: 'apple · 苹果', example: 'A is for apple.' },
        { word: 'Bb', ipa: '/b/', zh: 'ball · 球', example: 'B is for ball.' },
        { word: 'Cc', ipa: '/k/', zh: 'cat · 猫', example: 'C is for cat.' },
        { word: 'Dd', ipa: '/d/', zh: 'dog · 狗', example: 'D is for dog.' },
        { word: 'Ee', ipa: '/e/', zh: 'egg · 鸡蛋', example: 'E is for egg.' },
        { word: 'Ff', ipa: '/f/', zh: 'fish · 鱼', example: 'F is for fish.' },
        { word: 'Gg', ipa: '/ɡ/', zh: 'goat · 山羊', example: 'G is for goat.' },
        { word: 'Hh', ipa: '/h/', zh: 'hat · 帽子', example: 'H is for hat.' },
        { word: 'Ii', ipa: '/ɪ/', zh: 'igloo · 冰屋', example: 'I is for igloo.' },
        { word: 'Jj', ipa: '/dʒ/', zh: 'juice · 果汁', example: 'J is for juice.' },
        { word: 'Kk', ipa: '/k/', zh: 'kite · 风筝', example: 'K is for kite.' },
        { word: 'Ll', ipa: '/l/', zh: 'lion · 狮子', example: 'L is for lion.' },
        { word: 'Mm', ipa: '/m/', zh: 'moon · 月亮', example: 'M is for moon.' },
        { word: 'Nn', ipa: '/n/', zh: 'nose · 鼻子', example: 'N is for nose.' },
        { word: 'Oo', ipa: '/ɒ/', zh: 'orange · 橙子', example: 'O is for orange.' },
        { word: 'Pp', ipa: '/p/', zh: 'pig · 猪', example: 'P is for pig.' },
        { word: 'Qq', ipa: '/kw/', zh: 'queen · 女王', example: 'Q is for queen.' },
        { word: 'Rr', ipa: '/r/', zh: 'rabbit · 兔子', example: 'R is for rabbit.' },
        { word: 'Ss', ipa: '/s/', zh: 'sun · 太阳', example: 'S is for sun.' },
        { word: 'Tt', ipa: '/t/', zh: 'tiger · 老虎', example: 'T is for tiger.' },
        { word: 'Uu', ipa: '/ʌ/', zh: 'umbrella · 雨伞', example: 'U is for umbrella.' },
        { word: 'Vv', ipa: '/v/', zh: 'van · 面包车', example: 'V is for van.' },
        { word: 'Ww', ipa: '/w/', zh: 'water · 水', example: 'W is for water.' },
        { word: 'Xx', ipa: '/ks/', zh: 'box · 盒子', example: 'X is in box.' },
        { word: 'Yy', ipa: '/j/', zh: 'yellow · 黄色', example: 'Y is for yellow.' },
        { word: 'Zz', ipa: '/z/', zh: 'zebra · 斑马', example: 'Z is for zebra.' }
      ],
      sentences: [
        { en: 'A is for apple, a-a-apple.', zh: 'A 代表苹果，a-a-苹果。' },
        { en: 'B is for ball, b-b-ball.', zh: 'B 代表球，b-b-球。' },
        { en: 'C is for cat, c-c-cat.', zh: 'C 代表猫，c-c-猫。' }
      ]
    },
    {
      id: 'short-vowels',
      title: '短元音与 CVC 拼读',
      enTitle: 'Short Vowels & CVC Words',
      category: 'phonics',
      level: '入门',
      age: '5-7岁',
      minutes: 10,
      featured: true,
      summary: '掌握 a / e / i / o / u 五个短元音，把「辅音 + 元音 + 辅音」拼成一个完整单词。',
      tip: '先让孩子慢速拆读 c-a-t，再逐渐连起来读 cat；可用积木或手指逐音对齐。',
      vocab: [
        { word: 'cat', ipa: '/kæt/', zh: '猫', example: 'The cat is sleeping.' },
        { word: 'bed', ipa: '/bed/', zh: '床', example: 'The dog is on the bed.' },
        { word: 'pig', ipa: '/pɪɡ/', zh: '猪', example: 'The pig is pink.' },
        { word: 'dog', ipa: '/dɒɡ/', zh: '狗', example: 'My dog can run.' },
        { word: 'cup', ipa: '/kʌp/', zh: '杯子', example: 'This is my cup.' },
        { word: 'sun', ipa: '/sʌn/', zh: '太阳', example: 'The sun is bright.' },
        { word: 'map', ipa: '/mæp/', zh: '地图', example: 'Look at the map.' },
        { word: 'pen', ipa: '/pen/', zh: '钢笔', example: 'I have a pen.' },
        { word: 'hat', ipa: '/hæt/', zh: '帽子', example: 'Put on your hat.' },
        { word: 'box', ipa: '/bɒks/', zh: '盒子', example: 'The toy is in the box.' }
      ],
      sentences: [
        { en: 'The cat is on the mat.', zh: '猫在垫子上。' },
        { en: 'I see a big pig.', zh: '我看见一只大猪。' },
        { en: 'The sun is hot.', zh: '太阳很热。' },
        { en: 'A cup is on the bed.', zh: '床上有一个杯子。' }
      ]
    },
    {
      id: 'consonant-blends',
      title: '常见辅音组合',
      enTitle: 'Consonant Digraphs & Blends',
      category: 'phonics',
      level: '进阶',
      age: '5-7岁',
      minutes: 10,
      summary: '认识 sh、ch、th、ph 以及 bl、cl、st、fr 等组合，读准 ship、chair、three。',
      tip: '告诉孩子两个字母「合体」发一个新音，如 sh 发「嘘」的声音，ch 发「吃」的轻音。',
      vocab: [
        { word: 'ship', ipa: '/ʃɪp/', zh: '轮船', example: 'The ship is big.' },
        { word: 'chair', ipa: '/tʃeə(r)/', zh: '椅子', example: 'Sit on the chair.' },
        { word: 'three', ipa: '/θriː/', zh: '三', example: 'I have three books.' },
        { word: 'phone', ipa: '/fəʊn/', zh: '电话', example: 'This is a phone.' },
        { word: 'black', ipa: '/blæk/', zh: '黑色', example: 'The cat is black.' },
        { word: 'clock', ipa: '/klɒk/', zh: '时钟', example: 'The clock is on the wall.' },
        { word: 'star', ipa: '/stɑː(r)/', zh: '星星', example: 'I see a star.' },
        { word: 'frog', ipa: '/frɒɡ/', zh: '青蛙', example: 'The frog can jump.' },
        { word: 'tree', ipa: '/triː/', zh: '树', example: 'A bird is in the tree.' },
        { word: 'brush', ipa: '/brʌʃ/', zh: '刷子', example: 'Brush your teeth.' }
      ],
      sentences: [
        { en: 'The ship is on the sea.', zh: '轮船在海上。' },
        { en: 'I sit on the chair.', zh: '我坐在椅子上。' },
        { en: 'Look at the black clock.', zh: '看那个黑色的钟。' },
        { en: 'A frog is under the tree.', zh: '一只青蛙在树下。' }
      ]
    },
    {
      id: 'magic-e',
      title: '魔法字母 e',
      enTitle: 'Magic E (Long Vowels)',
      category: 'phonics',
      level: '进阶',
      age: '6-8岁',
      minutes: 10,
      summary: '词尾不发音的 e 会让前面的元音「说自己的名字」：cap → cape，kit → kite。',
      tip: '用对比法最有效：先读 cap / kit / not，再加 e 变成 cape / kite / note，让孩子听出变化。',
      vocab: [
        { word: 'cake', ipa: '/keɪk/', zh: '蛋糕', example: 'I like cake.' },
        { word: 'name', ipa: '/neɪm/', zh: '名字', example: 'What is your name?' },
        { word: 'bike', ipa: '/baɪk/', zh: '自行车', example: 'I ride a bike.' },
        { word: 'kite', ipa: '/kaɪt/', zh: '风筝', example: 'The kite is high.' },
        { word: 'note', ipa: '/nəʊt/', zh: '便条；音符', example: 'Write a note.' },
        { word: 'home', ipa: '/həʊm/', zh: '家', example: 'I am at home.' },
        { word: 'tube', ipa: '/tjuːb/', zh: '管子', example: 'This is a tube.' },
        { word: 'cute', ipa: '/kjuːt/', zh: '可爱的', example: 'The baby is cute.' }
      ],
      sentences: [
        { en: 'My name is Kate.', zh: '我叫凯特。' },
        { en: 'I like to ride a bike.', zh: '我喜欢骑自行车。' },
        { en: 'The kite is in the sky.', zh: '风筝在天上。' },
        { en: 'We are at home.', zh: '我们在家。' }
      ]
    },
    {
      id: 'colors-shapes',
      title: '颜色与形状',
      enTitle: 'Colors & Shapes',
      category: 'vocabulary',
      level: '入门',
      age: '4-6岁',
      minutes: 8,
      featured: true,
      summary: '常见颜色与几何形状，配合「找一找家里的红色」等生活小游戏。',
      tip: '在家里玩「I spy something red」：先说颜色，让孩子找出对应物品，边玩边记。',
      vocab: [
        { word: 'red', ipa: '/red/', zh: '红色', example: 'The apple is red.' },
        { word: 'blue', ipa: '/bluː/', zh: '蓝色', example: 'The sky is blue.' },
        { word: 'yellow', ipa: '/ˈjeləʊ/', zh: '黄色', example: 'The banana is yellow.' },
        { word: 'green', ipa: '/ɡriːn/', zh: '绿色', example: 'The leaf is green.' },
        { word: 'orange', ipa: '/ˈɒrɪndʒ/', zh: '橙色；橙子', example: 'I have an orange.' },
        { word: 'purple', ipa: '/ˈpɜːpl/', zh: '紫色', example: 'The grape is purple.' },
        { word: 'circle', ipa: '/ˈsɜːkl/', zh: '圆形', example: 'Draw a circle.' },
        { word: 'square', ipa: '/skweə(r)/', zh: '正方形', example: 'This is a square.' },
        { word: 'triangle', ipa: '/ˈtraɪæŋɡl/', zh: '三角形', example: 'A triangle has three sides.' },
        { word: 'star', ipa: '/stɑː(r)/', zh: '星形；星星', example: 'The star is yellow.' }
      ],
      sentences: [
        { en: 'The apple is red.', zh: '苹果是红色的。' },
        { en: 'I like blue.', zh: '我喜欢蓝色。' },
        { en: 'Draw a big circle.', zh: '画一个大大的圆。' },
        { en: 'What color is it?', zh: '它是什么颜色？' }
      ]
    },
    {
      id: 'numbers-1-20',
      title: '数字 1–20',
      enTitle: 'Numbers 1 to 20',
      category: 'vocabulary',
      level: '入门',
      age: '4-6岁',
      minutes: 10,
      summary: '从 one 到 twenty，结合数数、年龄和数量表达一起练。',
      tip: '用积木、水果实际数数，边指边说；重点区分 thirteen / thirty 的尾音。',
      vocab: [
        { word: 'one', zh: '一' }, { word: 'two', zh: '二' }, { word: 'three', zh: '三' },
        { word: 'four', zh: '四' }, { word: 'five', zh: '五' }, { word: 'six', zh: '六' },
        { word: 'seven', zh: '七' }, { word: 'eight', zh: '八' }, { word: 'nine', zh: '九' },
        { word: 'ten', zh: '十' }, { word: 'eleven', zh: '十一' }, { word: 'twelve', zh: '十二' },
        { word: 'thirteen', zh: '十三' }, { word: 'fourteen', zh: '十四' }, { word: 'fifteen', zh: '十五' },
        { word: 'sixteen', zh: '十六' }, { word: 'seventeen', zh: '十七' }, { word: 'eighteen', zh: '十八' },
        { word: 'nineteen', zh: '十九' }, { word: 'twenty', zh: '二十' }
      ],
      sentences: [
        { en: 'I have three apples.', zh: '我有三个苹果。' },
        { en: 'Count to ten with me.', zh: '和我一起数到十。' },
        { en: 'I am six years old.', zh: '我六岁了。' },
        { en: 'There are twelve birds.', zh: '有十二只鸟。' }
      ]
    },
    {
      id: 'animals',
      title: '可爱的动物',
      enTitle: 'Farm & Wild Animals',
      category: 'vocabulary',
      level: '入门',
      age: '4-7岁',
      minutes: 10,
      summary: '农场动物与野生动物，配合叫声模仿，是孩子最容易投入的主题。',
      tip: '模仿动物叫声并用英文造句：「The cow says moo.」，记忆会更牢。',
      vocab: [
        { word: 'cat', ipa: '/kæt/', zh: '猫', example: 'The cat says meow.' },
        { word: 'dog', ipa: '/dɒɡ/', zh: '狗', example: 'The dog says woof.' },
        { word: 'rabbit', ipa: '/ˈræbɪt/', zh: '兔子', example: 'The rabbit can hop.' },
        { word: 'duck', ipa: '/dʌk/', zh: '鸭子', example: 'The duck can swim.' },
        { word: 'cow', ipa: '/kaʊ/', zh: '奶牛', example: 'The cow gives milk.' },
        { word: 'pig', ipa: '/pɪɡ/', zh: '猪', example: 'The pig is pink.' },
        { word: 'horse', ipa: '/hɔːs/', zh: '马', example: 'The horse can run.' },
        { word: 'sheep', ipa: '/ʃiːp/', zh: '绵羊', example: 'The sheep is white.' },
        { word: 'panda', ipa: '/ˈpændə/', zh: '熊猫', example: 'The panda eats bamboo.' },
        { word: 'lion', ipa: '/ˈlaɪən/', zh: '狮子', example: 'The lion is strong.' },
        { word: 'tiger', ipa: '/ˈtaɪɡə(r)/', zh: '老虎', example: 'The tiger has stripes.' },
        { word: 'elephant', ipa: '/ˈelɪfənt/', zh: '大象', example: 'The elephant is huge.' },
        { word: 'monkey', ipa: '/ˈmʌŋki/', zh: '猴子', example: 'The monkey can climb.' },
        { word: 'bird', ipa: '/bɜːd/', zh: '鸟', example: 'The bird can fly.' },
        { word: 'fish', ipa: '/fɪʃ/', zh: '鱼', example: 'The fish is in the water.' }
      ],
      sentences: [
        { en: 'The panda is black and white.', zh: '熊猫是黑白相间的。' },
        { en: 'A duck can swim.', zh: '鸭子会游泳。' },
        { en: 'The elephant is very big.', zh: '大象非常大。' },
        { en: 'I like rabbits.', zh: '我喜欢兔子。' }
      ]
    },
    {
      id: 'food-fruits',
      title: '水果与食物',
      enTitle: 'Fruits & Food',
      category: 'vocabulary',
      level: '入门',
      age: '4-7岁',
      minutes: 10,
      summary: '餐桌上的高频词：水果、主食、饮品，适合在吃饭时自然复习。',
      tip: '吃饭时问「What is this?」「Do you like apples?」，把词汇变成真实对话。',
      vocab: [
        { word: 'apple', ipa: '/ˈæpl/', zh: '苹果', example: 'I eat an apple.' },
        { word: 'banana', ipa: '/bəˈnɑːnə/', zh: '香蕉', example: 'The banana is yellow.' },
        { word: 'orange', ipa: '/ˈɒrɪndʒ/', zh: '橙子', example: 'This orange is sweet.' },
        { word: 'grape', ipa: '/ɡreɪp/', zh: '葡萄', example: 'I like grapes.' },
        { word: 'strawberry', ipa: '/ˈstrɔːbəri/', zh: '草莓', example: 'The strawberry is red.' },
        { word: 'watermelon', ipa: '/ˈwɔːtəmelən/', zh: '西瓜', example: 'Watermelon is juicy.' },
        { word: 'bread', ipa: '/bred/', zh: '面包', example: 'I have bread for breakfast.' },
        { word: 'milk', ipa: '/mɪlk/', zh: '牛奶', example: 'Drink your milk.' },
        { word: 'egg', ipa: '/eɡ/', zh: '鸡蛋', example: 'The egg is on the plate.' },
        { word: 'rice', ipa: '/raɪs/', zh: '米饭', example: 'We eat rice for lunch.' },
        { word: 'noodles', ipa: '/ˈnuːdlz/', zh: '面条', example: 'I like noodles.' },
        { word: 'water', ipa: '/ˈwɔːtə(r)/', zh: '水', example: 'Drink some water.' },
        { word: 'cake', ipa: '/keɪk/', zh: '蛋糕', example: 'Happy birthday, cake!' },
        { word: 'juice', ipa: '/dʒuːs/', zh: '果汁', example: 'Can I have some juice?' }
      ],
      sentences: [
        { en: 'I like bananas.', zh: '我喜欢香蕉。' },
        { en: 'Drink some water, please.', zh: '请喝点水。' },
        { en: 'The egg is on the table.', zh: '鸡蛋在桌上。' },
        { en: 'We have rice for lunch.', zh: '我们午饭吃米饭。' }
      ]
    },
    {
      id: 'family-body',
      title: '家庭与身体部位',
      enTitle: 'Family & Body Parts',
      category: 'vocabulary',
      level: '入门',
      age: '4-6岁',
      minutes: 10,
      summary: '介绍家人与认识身体，配合「Touch your nose」TPR 动作指令效果最好。',
      tip: 'TPR（全身反应法）：家长说英文指令，孩子做动作，先听懂再开口。',
      vocab: [
        { word: 'mom', zh: '妈妈', example: 'This is my mom.' },
        { word: 'dad', zh: '爸爸', example: 'This is my dad.' },
        { word: 'grandma', zh: '奶奶／外婆', example: 'I love grandma.' },
        { word: 'grandpa', zh: '爷爷／外公', example: 'Grandpa is kind.' },
        { word: 'sister', zh: '姐妹', example: 'She is my sister.' },
        { word: 'brother', zh: '兄弟', example: 'He is my brother.' },
        { word: 'head', ipa: '/hed/', zh: '头', example: 'Touch your head.' },
        { word: 'eye', ipa: '/aɪ/', zh: '眼睛', example: 'I have two eyes.' },
        { word: 'ear', ipa: '/ɪə(r)/', zh: '耳朵', example: 'Touch your ear.' },
        { word: 'nose', ipa: '/nəʊz/', zh: '鼻子', example: 'This is my nose.' },
        { word: 'mouth', ipa: '/maʊθ/', zh: '嘴', example: 'Open your mouth.' },
        { word: 'hand', ipa: '/hænd/', zh: '手', example: 'Wash your hands.' },
        { word: 'foot', ipa: '/fʊt/', zh: '脚', example: 'Stamp your foot.' },
        { word: 'leg', ipa: '/leɡ/', zh: '腿', example: 'Move your legs.' }
      ],
      sentences: [
        { en: 'This is my mom.', zh: '这是我的妈妈。' },
        { en: 'I have two eyes.', zh: '我有两只眼睛。' },
        { en: 'Touch your nose.', zh: '摸摸你的鼻子。' },
        { en: 'Wash your hands, please.', zh: '请洗洗手。' }
      ]
    },
    {
      id: 'school-things',
      title: '学校用品',
      enTitle: 'School Supplies',
      category: 'vocabulary',
      level: '入门',
      age: '5-7岁',
      minutes: 8,
      summary: '书包和书桌上的常见物品，练习「This is my…」与「Where is my…?」。',
      tip: '整理书包时让孩子用英文说出每件物品，顺便建立收纳习惯。',
      vocab: [
        { word: 'book', ipa: '/bʊk/', zh: '书', example: 'This is my book.' },
        { word: 'pencil', ipa: '/ˈpensl/', zh: '铅笔', example: 'I need a pencil.' },
        { word: 'pen', ipa: '/pen/', zh: '钢笔', example: 'This is my pen.' },
        { word: 'ruler', ipa: '/ˈruːlə(r)/', zh: '尺子', example: 'Where is my ruler?' },
        { word: 'bag', ipa: '/bæɡ/', zh: '书包', example: 'My bag is blue.' },
        { word: 'eraser', ipa: '/ɪˈreɪzə(r)/', zh: '橡皮', example: 'Can I use your eraser?' },
        { word: 'desk', ipa: '/desk/', zh: '书桌', example: 'Put it on the desk.' },
        { word: 'chair', ipa: '/tʃeə(r)/', zh: '椅子', example: 'Sit on the chair.' },
        { word: 'crayon', ipa: '/ˈkreɪən/', zh: '蜡笔', example: 'I like this crayon.' },
        { word: 'notebook', ipa: '/ˈnəʊtbʊk/', zh: '笔记本', example: 'Open your notebook.' },
        { word: 'scissors', ipa: '/ˈsɪzəz/', zh: '剪刀', example: 'Be careful with scissors.' },
        { word: 'glue', ipa: '/ɡluː/', zh: '胶水', example: 'Use some glue.' }
      ],
      sentences: [
        { en: 'This is my book.', zh: '这是我的书。' },
        { en: 'Where is my pencil?', zh: '我的铅笔在哪里？' },
        { en: 'Put the bag on the desk.', zh: '把书包放在书桌上。' },
        { en: 'I have a new ruler.', zh: '我有一把新尺子。' }
      ]
    },
    {
      id: 'greetings',
      title: '问候与自我介绍',
      enTitle: 'Greetings & Introductions',
      category: 'speaking',
      level: '入门',
      age: '5-8岁',
      minutes: 8,
      featured: true,
      summary: '见面、告别、道谢与自我介绍，是最先能用起来的真实社交表达。',
      tip: '建议亲子角色扮演：家长演新朋友，孩子练习「What is your name? / My name is…」。',
      vocab: [
        { word: 'Hello', zh: '你好' },
        { word: 'Good morning', zh: '早上好' },
        { word: 'Good afternoon', zh: '下午好' },
        { word: 'Good night', zh: '晚安' },
        { word: 'How are you?', zh: '你好吗？' },
        { word: "I'm fine, thank you", zh: '我很好，谢谢' },
        { word: "What's your name?", zh: '你叫什么名字？' },
        { word: 'My name is…', zh: '我叫……' },
        { word: 'Nice to meet you', zh: '很高兴认识你' },
        { word: 'Thank you', zh: '谢谢' },
        { word: "You're welcome", zh: '不客气' },
        { word: 'Goodbye / Bye', zh: '再见' }
      ],
      sentences: [
        { en: 'Hello! What is your name?', zh: '你好！你叫什么名字？' },
        { en: 'My name is Leo. Nice to meet you!', zh: '我叫利奥。很高兴认识你！' },
        { en: 'How are you today? — I am fine, thank you.', zh: '你今天好吗？——我很好，谢谢。' },
        { en: 'Good night, Mom. Good night, Dad.', zh: '晚安，妈妈。晚安，爸爸。' }
      ]
    },
    {
      id: 'daily-routines',
      title: '一天的生活',
      enTitle: 'My Daily Routine',
      category: 'speaking',
      level: '进阶',
      age: '6-9岁',
      minutes: 10,
      summary: '从起床到睡觉的日常动作短语，把英语融入每天的作息流程。',
      tip: '把短语贴在学习角或冰箱上，每天做到哪一步就指读哪一句。',
      vocab: [
        { word: 'get up', zh: '起床' },
        { word: 'brush my teeth', zh: '刷牙' },
        { word: 'wash my face', zh: '洗脸' },
        { word: 'have breakfast', zh: '吃早餐' },
        { word: 'go to school', zh: '去上学' },
        { word: 'have lunch', zh: '吃午餐' },
        { word: 'play outside', zh: '在外面玩' },
        { word: 'read a book', zh: '读书' },
        { word: 'have dinner', zh: '吃晚餐' },
        { word: 'take a bath', zh: '洗澡' },
        { word: 'go to bed', zh: '上床睡觉' }
      ],
      sentences: [
        { en: 'I get up at seven.', zh: '我七点起床。' },
        { en: 'I brush my teeth every morning.', zh: '我每天早上刷牙。' },
        { en: 'I read a book before bed.', zh: '我睡前读一本书。' },
        { en: 'It is time to go to bed.', zh: '该上床睡觉了。' }
      ]
    },
    {
      id: 'be-verbs',
      title: 'Be 动词与简单句',
      enTitle: 'am / is / are',
      category: 'grammar',
      level: '进阶',
      age: '6-9岁',
      minutes: 10,
      summary: '用「我是 / 你是 / 他她是 / 我们是」搭建第一个完整英文句子。',
      tip: '编一句口诀帮孩子记：我用 am，你用 are，is 跟着他她它，复数全用 are。',
      vocab: [
        { word: 'I am', zh: '我是', example: 'I am happy.' },
        { word: 'You are', zh: '你是', example: 'You are my friend.' },
        { word: 'He is', zh: '他是', example: 'He is tall.' },
        { word: 'She is', zh: '她是', example: 'She is my sister.' },
        { word: 'It is', zh: '它是', example: 'It is a cat.' },
        { word: 'We are', zh: '我们是', example: 'We are at school.' },
        { word: 'They are', zh: '他们是', example: 'They are playing.' },
        { word: 'This is', zh: '这是', example: 'This is my dog.' },
        { word: 'That is', zh: '那是', example: 'That is a bird.' }
      ],
      sentences: [
        { en: 'I am happy today.', zh: '我今天很开心。' },
        { en: 'She is my sister.', zh: '她是我的姐姐。' },
        { en: 'It is a little cat.', zh: '它是一只小猫。' },
        { en: 'We are at school.', zh: '我们在学校。' }
      ]
    },
    {
      id: 'prepositions',
      title: '方位介词',
      enTitle: 'in / on / under / behind',
      category: 'grammar',
      level: '进阶',
      age: '6-9岁',
      minutes: 8,
      summary: '用玩具藏猫猫，掌握 in、on、under、behind、next to 等位置表达。',
      tip: '拿一个小球和盒子实演：把球放进盒子、放在盒上、藏在盒下，边做边说。',
      vocab: [
        { word: 'in', zh: '在……里面', example: 'The ball is in the box.' },
        { word: 'on', zh: '在……上面', example: 'The book is on the desk.' },
        { word: 'under', zh: '在……下面', example: 'The cat is under the table.' },
        { word: 'behind', zh: '在……后面', example: 'I am behind the door.' },
        { word: 'next to', zh: '在……旁边', example: 'The chair is next to the desk.' },
        { word: 'in front of', zh: '在……前面', example: 'The dog is in front of me.' },
        { word: 'between', zh: '在……之间', example: 'The pen is between two books.' },
        { word: 'near', zh: '在……附近', example: 'The park is near my home.' }
      ],
      sentences: [
        { en: 'The cat is under the table.', zh: '猫在桌子下面。' },
        { en: 'The book is on the desk.', zh: '书在书桌上。' },
        { en: 'The ball is in the box.', zh: '球在盒子里。' },
        { en: 'Where is my toy? — It is behind the chair.', zh: '我的玩具在哪儿？——在椅子后面。' }
      ]
    },
    {
      id: 'songs-chants',
      title: '经典英文儿歌',
      enTitle: 'Songs & Action Chants',
      category: 'songs',
      level: '入门',
      age: '4-7岁',
      minutes: 12,
      summary: '三首适合亲子共唱的韵律儿歌，配合动作建立节奏感与语感。',
      tip: '节奏比发音准确更重要，先跟着拍手打节拍，再慢慢加入歌词和动作。',
      vocab: [
        { word: 'head', zh: '头' }, { word: 'shoulder', zh: '肩膀' },
        { word: 'knee', zh: '膝盖' }, { word: 'toe', zh: '脚趾' },
        { word: 'rain', zh: '雨' }, { word: 'sun', zh: '太阳' },
        { word: 'clap', zh: '拍手' }, { word: 'sing', zh: '唱歌' }
      ],
      sentences: [
        { en: 'Head, shoulders, knees and toes, knees and toes.', zh: '头、肩、膝、脚趾，膝和脚趾。（边唱边指）' },
        { en: 'Rain, rain, go away, come again another day.', zh: '雨啊雨啊快走开，改天再来吧。' },
        { en: 'A B C D E F G, H I J K, L M N O P.', zh: '字母歌片段。' },
        { en: 'Clap your hands, stamp your feet!', zh: '拍拍手，跺跺脚！' }
      ],
      notes: [
        '《ABC Song》：熟悉字母顺序，配合字母卡片效果更好。',
        '《Head, Shoulders, Knees and Toes》：经典 TPR 动作歌，可逐渐加快速度。',
        '《Rain, Rain, Go Away》：雨天应景，句式简单，适合跟唱。',
        '《If You\'re Happy and You Know It》：情绪表达 + 动作指令，适合家庭互动。'
      ]
    },
    {
      id: 'reading-list',
      title: '分级绘本与亲子共读',
      enTitle: 'Graded Readers & Read-Aloud',
      category: 'reading',
      level: '入门',
      age: '4-9岁',
      minutes: 15,
      summary: '按难度整理的英文绘本清单与共读方法，每天 10 分钟培养阅读习惯。',
      tip: '共读时不要逐字翻译，先用图片猜意思；重复读同一本，孩子会越来越敢开口。',
      vocab: [
        { word: 'story', zh: '故事' }, { word: 'page', zh: '页' },
        { word: 'picture', zh: '图画' }, { word: 'read', zh: '读' },
        { word: 'bear', zh: '熊' }, { word: 'caterpillar', zh: '毛毛虫' },
        { word: 'moon', zh: '月亮' }, { word: 'goodnight', zh: '晚安' }
      ],
      sentences: [
        { en: 'Let us read a story together.', zh: '我们一起读个故事吧。' },
        { en: 'Look at the picture. What can you see?', zh: '看这幅图，你看到了什么？' },
        { en: 'Turn the page, please.', zh: '请翻一页。' },
        { en: 'The End. Goodnight!', zh: '故事结束啦，晚安！' }
      ],
      notes: [
        '启蒙阶段：Eric Carle《The Very Hungry Caterpillar》、Bill Martin《Brown Bear, Brown Bear, What Do You See?》——重复句式强，适合跟读。',
        '睡前温馨：Margaret Wise Brown《Goodnight Moon》、Lucy Cousins《Maisy》系列。',
        '分级进阶：Oxford Reading Tree（牛津树）1–5 阶、RAZ（Reading A-Z）aa–C 阶，按孩子兴趣选读。',
        '共读三步：先看图猜内容 → 家长朗读并指读 → 让孩子跟读重复句或复述一个角色。'
      ]
    }
  ]
});
