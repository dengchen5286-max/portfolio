/* ============================================================
   SITE DATA —— 你只需要改这个文件
   改完保存，刷新浏览器即可。不需要编译、不需要装任何东西。
   ============================================================ */

window.SITE = {

  /* ---------- 基本信息 ---------- */
  nameCjk: '单纯',           // 中文名，显示在 Hero 与页脚
  latinFirst: '广东第一深情',            // Hero 大标题第一行（英文/拼音）
  latinLast: '仲恺',             // Hero 大标题第二行
  brand: '奶娃龙龙',            // 左上角品牌名 + 开场加载时的字（建议全大写）
  role: '3D 艺术家 · 动效设计 · 交互装置',
  roleShort: 'PORTFOLIO',
  year: '2026',

  /* ---------- Hero 区 ---------- */
  heroKicker: '独立创作者 · 上海 / 可远程',
  heroLede: '在三维、动态与交互的交界处工作。把算法当作材料，把光当作结构，把观看变成一场可以被身体感知的事件。',

  /* ---------- 作品列表 ---------- */
  worksTitle: '作品',
  worksNote: '精选 6 件 —— 装置、影像与实时生成。点击查看细节。',
  worksFoot: '更多项目与过程文档，欢迎邮件索取。',

  /* 每件作品：
     idx   编号（显示用，随便改）
     title 标题
     kicker 类别 · 年份
     img   图片路径（换成你自己的图，放进 assets/img/）
     desc  一句话介绍
     meta  右侧详情里的条目，键名随意
     link  外部链接，没有就留空字符串
  */
  works: [
    {
      idx: '01',
      title: '悬镜 / SUSPENDED MIRRORS',
      kicker: '空间装置 · 2025',
      img: 'assets/img/work-cubes.jpg',
      desc: '三十六个镜面立方体悬吊于全黑空间，随观众移动缓慢改变角度，把一束顶光切成不断重组的碎片。',
      meta: { '媒介': '镜面亚克力 · 步进电机 · 深度相机', '尺寸': '6 × 6 × 4 m', '地点': '上海 · 西岸艺术中心', '角色': '概念 / 结构 / 程序' },
      link: ''
    },
    {
      idx: '02',
      title: '流体研究 / FERRO',
      kicker: '实时生成影像 · 2025',
      img: 'assets/img/work-ferrofluid.jpg',
      desc: '磁流体在声场中长出尖刺。声音的包络被直接翻译成磁场强度，让声音第一次拥有了可被看见的骨骼。',
      meta: { '媒介': 'TouchDesigner · 磁流体 · 声音分析', '输出': '3840 × 2160 / 60fps', '场合': '杭州 · 声音艺术节', '角色': '视觉开发' },
      link: ''
    },
    {
      idx: '03',
      title: '长廊 / THE CORRIDOR',
      kicker: '交互装置 · 2024',
      img: 'assets/img/work-corridor.jpg',
      desc: '七十二道垂直光栅随行者的位置依次呼吸。走到尽头时，光会全部熄灭 —— 那是对「被观看」的一次反问。',
      meta: { '媒介': 'LED 灯带 · 激光测距 · Arduino', '尺寸': '24 × 3 × 3 m', '地点': '深圳 · 新媒体艺术周', '角色': '交互 / 硬件' },
      link: ''
    },
    {
      idx: '04',
      title: '波 / WAVE FIELD',
      kicker: '动态雕塑 · 2024',
      img: 'assets/img/work-spheres.jpg',
      desc: '两千四百颗铬球以极细的钢索悬吊，通过逐点升降构成一道持续流动的波。没有两秒是相同的。',
      meta: { '媒介': '铬球 · 钢索 · 伺服阵列', '尺寸': '5 × 2 × 2 m', '地点': '北京 · 设计周', '角色': '机械设计 / 控制' },
      link: ''
    },
    {
      idx: '05',
      title: '投影体 / FACADE',
      kicker: '建筑投影 · 2024',
      img: 'assets/img/work-facade.jpg',
      desc: '以混凝土立面的接缝为网格，用极简白线重建建筑的第二层皮肤。几何在雾里生长，又被雾吞掉。',
      meta: { '媒介': '3 台 30K 激光投影 · Notch', '尺寸': '立面 42 × 18 m', '地点': '广州 · 城市光影季', '角色': '视觉设计 / 现场映射' },
      link: ''
    },
    {
      idx: '06',
      title: '析光 / DICHROIC',
      kicker: '材质研究 · 2023',
      img: 'assets/img/work-glass.jpg',
      desc: '二向色玻璃的光谱实验。同一块材料，在不同角度下会给出完全不同的颜色 —— 这是对「客观色彩」的怀疑。',
      meta: { '媒介': '二向色玻璃 · 微距摄影', '输出': '系列 12 张', '场合': '线上 / 印刷画册', '角色': '摄影 / 材质' },
      link: ''
    }
  ],

  /* ---------- 关于 ---------- */
  aboutLede: '我做的东西大多关于「观看的条件」——光怎么落在材料上，身体怎么进入空间，代码怎么在正确的那一帧失效。',
  aboutBody: '过去五年在三维、动态图形与交互装置之间来回。做过美术馆里的永久装置，也做过只有三十秒的片头；带过三人的小组，也一个人从焊接到着色器全部做完。相信克制比堆叠更难，相信一个准确的停顿比十个别出心裁的转场更有力量。目前以独立创作者身份工作，接受委托与驻地合作。',

  stats: [
    { n: '32', label: '完成项目' },
    { n: '9', label: '落地装置' },
    { n: '5', label: '年经验' },
    { n: '3', label: '获奖 / 提名' }
  ],

  skills: ['Blender', 'Houdini', 'TouchDesigner', 'Cinema 4D', 'After Effects', 'Three.js', 'Arduino', 'Notch'],

  /* ---------- 联系 ---------- */
  contactLede: '有项目、驻地或只是想说句话，都欢迎。通常 24 小时内回复。',
  email: 'hello@yourname.com',

  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Behance',   href: 'https://behance.net/' },
    { label: 'Bilibili',  href: 'https://bilibili.com/' },
    { label: 'GitHub',    href: 'https://github.com/' }
  ]
};
