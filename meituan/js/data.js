// 换换 · 技能互换平台 — 种子数据
window.HUANHUAN_DATA = {
  categories: [
    { id: 'music', name: '音乐', color: '#C45C26' },
    { id: 'lang', name: '语言', color: '#2F5D50' },
    { id: 'code', name: '编程', color: '#3D5A80' },
    { id: 'design', name: '设计', color: '#8B4F65' },
    { id: 'sport', name: '运动', color: '#5C6B3F' },
    { id: 'life', name: '生活', color: '#B07D4F' },
    { id: 'academic', name: '学术', color: '#4A5568' }
  ],

  skills: [
    { id: 'guitar', name: '吉他', cat: 'music' },
    { id: 'ukulele', name: '尤克里里', cat: 'music' },
    { id: 'piano', name: '钢琴', cat: 'music' },
    { id: 'vocal', name: '声乐', cat: 'music' },
    { id: 'drum', name: '架子鼓', cat: 'music' },

    { id: 'english', name: '英语口语', cat: 'lang' },
    { id: 'japanese', name: '日语', cat: 'lang' },
    { id: 'french', name: '法语', cat: 'lang' },
    { id: 'spanish', name: '西班牙语', cat: 'lang' },
    { id: 'mandarin', name: '普通话', cat: 'lang' },

    { id: 'python', name: 'Python', cat: 'code' },
    { id: 'js', name: 'JavaScript', cat: 'code' },
    { id: 'frontend', name: '前端开发', cat: 'code' },
    { id: 'ai', name: 'AI 应用', cat: 'code' },
    { id: 'data', name: '数据分析', cat: 'code' },

    { id: 'photo', name: '摄影', cat: 'design' },
    { id: 'video', name: '视频剪辑', cat: 'design' },
    { id: 'illustration', name: '插画', cat: 'design' },
    { id: 'ui', name: 'UI 设计', cat: 'design' },
    { id: 'calligraphy', name: '书法', cat: 'design' },

    { id: 'yoga', name: '瑜伽', cat: 'sport' },
    { id: 'climb', name: '攀岩', cat: 'sport' },
    { id: 'run', name: '跑步训练', cat: 'sport' },
    { id: 'swim', name: '游泳', cat: 'sport' },
    { id: 'skate', name: '滑板', cat: 'sport' },

    { id: 'coffee', name: '咖啡拉花', cat: 'life' },
    { id: 'bake', name: '烘焙', cat: 'life' },
    { id: 'cook', name: '中式烹饪', cat: 'life' },
    { id: 'plant', name: '植物养护', cat: 'life' },
    { id: 'makeup', name: '化妆', cat: 'life' },

    { id: 'math', name: '高等数学', cat: 'academic' },
    { id: 'resume', name: '简历面试', cat: 'academic' },
    { id: 'paper', name: '学术写作', cat: 'academic' },
    { id: 'slides', name: 'PPT / 演讲', cat: 'academic' }
  ],

  // 18 位用户：id, name, initial, city, bio, teach, learn, level, rating, done, avatarColor
  users: [
    {
      id: 'u01', name: '林晚晴', initial: '晚', city: '上海', color: '#C45C26',
      bio: '自由摄影师，喜欢用镜头讲小故事。周末常在武康路拍照。',
      teach: [
        { id: 'photo', level: '专业' },
        { id: 'video', level: '熟练' }
      ],
      learn: [{ id: 'guitar', level: '入门' }, { id: 'english', level: '进阶' }],
      rating: 4.9, done: 23, avail: '周末下午'
    },
    {
      id: 'u02', name: '周予安', initial: '予', city: '上海', color: '#2F5D50',
      bio: '程序员一枚，写了五年 Python。相信最好的学习是教会别人。',
      teach: [
        { id: 'python', level: '专业' },
        { id: 'data', level: '熟练' }
      ],
      learn: [{ id: 'photo', level: '入门' }, { id: 'coffee', level: '入门' }],
      rating: 4.8, done: 31, avail: '工作日晚'
    },
    {
      id: 'u03', name: '沈知夏', initial: '夏', city: '杭州', color: '#8B4F65',
      bio: '插画师，画温柔的人和猫。也教零基础手绘。',
      teach: [
        { id: 'illustration', level: '专业' },
        { id: 'calligraphy', level: '熟练' }
      ],
      learn: [{ id: 'japanese', level: '入门' }, { id: 'bake', level: '入门' }],
      rating: 5.0, done: 18, avail: '灵活'
    },
    {
      id: 'u04', name: '陈屿', initial: '屿', city: '深圳', color: '#3D5A80',
      bio: '吉他老师，教过 200+ 学生。民谣、指弹都能带。',
      teach: [
        { id: 'guitar', level: '专业' },
        { id: 'ukulele', level: '熟练' },
        { id: 'vocal', level: '熟练' }
      ],
      learn: [{ id: 'python', level: '入门' }, { id: 'ui', level: '入门' }],
      rating: 4.9, done: 45, avail: '周末'
    },
    {
      id: 'u05', name: '苏念', initial: '念', city: '北京', color: '#B07D4F',
      bio: '咖啡师，拉花比赛拿过奖。想把好喝的手冲分享出去。',
      teach: [
        { id: 'coffee', level: '专业' },
        { id: 'bake', level: '熟练' }
      ],
      learn: [{ id: 'photo', level: '入门' }, { id: 'french', level: '入门' }],
      rating: 4.7, done: 16, avail: '工作日下午'
    },
    {
      id: 'u06', name: '顾青禾', initial: '禾', city: '上海', color: '#5C6B3F',
      bio: '瑜伽教练，RYT500。相信身体会记住温柔。',
      teach: [
        { id: 'yoga', level: '专业' },
        { id: 'run', level: '熟练' }
      ],
      learn: [{ id: 'illustration', level: '入门' }, { id: 'english', level: '进阶' }],
      rating: 4.9, done: 28, avail: '清晨 / 周末'
    },
    {
      id: 'u07', name: '江辞', initial: '辞', city: '北京', color: '#4A5568',
      bio: '大厂设计师，做产品也做品牌。可以聊作品集。',
      teach: [
        { id: 'ui', level: '专业' },
        { id: 'slides', level: '熟练' }
      ],
      learn: [{ id: 'guitar', level: '入门' }, { id: 'cook', level: '入门' }],
      rating: 4.8, done: 22, avail: '周末'
    },
    {
      id: 'u08', name: '许星河', initial: '星', city: '成都', color: '#C45C26',
      bio: '日语 N1，在京都交换过一年。想教真正能开口的日语。',
      teach: [
        { id: 'japanese', level: '专业' },
        { id: 'mandarin', level: '熟练' }
      ],
      learn: [{ id: 'video', level: '入门' }, { id: 'skate', level: '入门' }],
      rating: 4.9, done: 37, avail: '工作日晚 / 周末'
    },
    {
      id: 'u09', name: '白露', initial: '露', city: '广州', color: '#8B4F65',
      bio: '前 HR，帮同学改简历、模拟面试。走过秋招也走过春招。',
      teach: [
        { id: 'resume', level: '专业' },
        { id: 'slides', level: '熟练' }
      ],
      learn: [{ id: 'coffee', level: '入门' }, { id: 'data', level: '入门' }],
      rating: 5.0, done: 52, avail: '弹性'
    },
    {
      id: 'u10', name: '唐野', initial: '野', city: '重庆', color: '#5C6B3F',
      bio: '滑板十年，摔过也站起来过。想带更多人安全入坑。',
      teach: [
        { id: 'skate', level: '专业' },
        { id: 'climb', level: '熟练' }
      ],
      learn: [{ id: 'photo', level: '入门' }, { id: 'english', level: '入门' }],
      rating: 4.6, done: 12, avail: '周末全天'
    },
    {
      id: 'u11', name: '温言', initial: '言', city: '上海', color: '#2F5D50',
      bio: '英语专八，外企工作五年。口语陪练，不纠错式教学。',
      teach: [
        { id: 'english', level: '专业' },
        { id: 'resume', level: '熟练' }
      ],
      learn: [{ id: 'piano', level: '入门' }, { id: 'cook', level: '入门' }],
      rating: 4.8, done: 41, avail: '工作日晚'
    },
    {
      id: 'u12', name: '叶沉舟', initial: '舟', city: '杭州', color: '#3D5A80',
      bio: '前端工程师，开源爱好者。JS 从入门到能做项目。',
      teach: [
        { id: 'js', level: '专业' },
        { id: 'frontend', level: '专业' },
        { id: 'ai', level: '熟练' }
      ],
      learn: [{ id: 'yoga', level: '入门' }, { id: 'coffee', level: '入门' }],
      rating: 4.9, done: 34, avail: '周末'
    },
    {
      id: 'u13', name: '方糖', initial: '糖', city: '上海', color: '#B07D4F',
      bio: '烘焙教室主理人，甜品是认真生活的方式。',
      teach: [
        { id: 'bake', level: '专业' },
        { id: 'cook', level: '熟练' }
      ],
      learn: [{ id: 'photo', level: '进阶' }, { id: 'illustration', level: '入门' }],
      rating: 5.0, done: 29, avail: '周末'
    },
    {
      id: 'u14', name: '孟云归', initial: '归', city: '南京', color: '#4A5568',
      bio: '数学系博士，讲题有耐心。高数、线代、概统都能聊。',
      teach: [
        { id: 'math', level: '专业' },
        { id: 'python', level: '熟练' }
      ],
      learn: [{ id: 'guitar', level: '入门' }, { id: 'vocal', level: '入门' }],
      rating: 4.9, done: 38, avail: '工作日晚 / 周末'
    },
    {
      id: 'u15', name: '柳听雨', initial: '听', city: '上海', color: '#8B4F65',
      bio: '钢琴老师，英皇八级。儿童成人都教，从兴趣出发。',
      teach: [
        { id: 'piano', level: '专业' },
        { id: 'vocal', level: '熟练' }
      ],
      learn: [{ id: 'ui', level: '入门' }, { id: 'japanese', level: '入门' }],
      rating: 4.8, done: 26, avail: '周末 / 工作日晚'
    },
    {
      id: 'u16', name: '陆青野', initial: '青', city: '成都', color: '#5C6B3F',
      bio: '游泳教练，省队退役。四种泳姿都能教。',
      teach: [
        { id: 'swim', level: '专业' },
        { id: 'run', level: '熟练' }
      ],
      learn: [{ id: 'video', level: '入门' }, { id: 'python', level: '入门' }],
      rating: 4.7, done: 19, avail: '清晨 / 周末'
    },
    {
      id: 'u17', name: '谢拾光', initial: '光', city: '北京', color: '#C45C26',
      bio: '纪录片剪辑，喜欢慢节奏叙事。剪辑不只是软件操作。',
      teach: [
        { id: 'video', level: '专业' },
        { id: 'photo', level: '熟练' }
      ],
      learn: [{ id: 'spanish', level: '入门' }, { id: 'climb', level: '入门' }],
      rating: 4.9, done: 21, avail: '灵活'
    },
    {
      id: 'u18', name: '季明月', initial: '月', city: '广州', color: '#2F5D50',
      bio: '对外汉语老师，也说一口漂亮的法语。语言是打开世界的钥匙。',
      teach: [
        { id: 'french', level: '专业' },
        { id: 'mandarin', level: '专业' },
        { id: 'english', level: '熟练' }
      ],
      learn: [{ id: 'bake', level: '入门' }, { id: 'yoga', level: '入门' }],
      rating: 5.0, done: 47, avail: '工作日晚'
    }
  ],

  // 预置几条互换记录，展示状态机
  seedExchanges: [
    {
      id: 'e1', from: 'u01', to: 'u04',
      offer: 'photo', want: 'guitar',
      status: 'done',
      note: '想拍一组街头人像，顺便把吉他捡起来。',
      createdAt: '2026-09-12',
      rating: 5,
      review: '晚晴姐拍的照片太好看了，教得也很细。'
    },
    {
      id: 'e2', from: 'u02', to: 'u13',
      offer: 'python', want: 'bake',
      status: 'accepted',
      note: '想学会做提拉米苏，我可以教你用 Python 做数据分析小项目。',
      createdAt: '2026-10-01',
      rating: null,
      review: null
    },
    {
      id: 'e3', from: 'u02', to: 'u01',
      offer: 'data', want: 'photo',
      status: 'pending',
      note: '看到你在教摄影，我想学一下构图和光影。',
      createdAt: '2026-10-08',
      rating: null,
      review: null
    }
  ]
};
