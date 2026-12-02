# 作品集网站 · 使用说明

纯静态站点，零依赖、零构建。所有文案集中在 `assets/js/data.js` 一个文件里。

---

## 一、本地预览

直接双击 `index.html` 也能看，但用本地服务更接近线上效果（推荐）：

```powershell
# 在项目目录下执行（需要 Node.js）
node _dev/serve.js . 8123
```

然后浏览器打开 <http://127.0.0.1:8123>

> 不需要 Node 也可以：装个 VS Code 的 Live Server 插件，右键 `index.html` → Open with Live Server。

---

## 二、改成你自己的内容

**只改 `assets/js/data.js`**，保存后刷新浏览器即可。

```js
nameCjk: '你的名字',      // 中文名
latinFirst: 'YOUR',       // 首屏大标题第一行
latinLast: 'NAME',        // 首屏大标题第二行
brand: 'YOUR NAME',       // 左上角品牌名 / 开场加载文字
role: '3D 艺术家 · 动效设计 · 交互装置',
heroKicker: '独立创作者 · 上海 / 可远程',
heroLede: '首屏那段介绍文字……',
email: 'hello@yourname.com',
```

### 换作品图

1. 把你的图片放进 `assets/img/` 文件夹（建议 JPG，宽度 1600–2000px，单张 < 500KB）
2. 在 `data.js` 的 `works` 数组里改 `img` 路径：

```js
{
  idx: '01',
  title: '作品名 / ENGLISH TITLE',
  kicker: '空间装置 · 2025',
  img: 'assets/img/我的作品.jpg',   // ← 改这里
  desc: '一句话介绍，会显示在图片上。',
  meta: { '媒介': '……', '尺寸': '……', '角色': '……' },  // 详情页的条目，随意加减
  link: ''                          // 有视频/项目链接就填，没有留空
}
```

**增删作品**：直接在 `works` 数组里加/删一项即可，编号和布局会自动适配。

> ⚠️ 图片是 3:2 的 `object-fit: cover` 裁切显示，主体尽量放画面中间。

### 换首屏大图

替换 `assets/img/hero.jpg`（保持同名即可，不用改代码）。
建议 16:9、深色背景的图，因为上面会叠一层黑色渐变。

### 换关于页照片

替换 `assets/img/portrait.jpg`，建议竖构图 3:4。

---

## 三、部署上线（免费）

### 方案 A：Netlify Drop（最快，1 分钟）

1. 打开 <https://app.netlify.com/drop>
2. 把整个 `网页开发` 文件夹拖进去
3. 拿到一个 `xxx.netlify.app` 的网址 —— 完成了

想改域名：站点设置 → Domain management → Options → Edit site name。

### 方案 B：GitHub Pages（推荐，链接一定公开）

本地仓库已经初始化并提交好了，你只需要做三步：

**1. 在 GitHub 建仓库**

打开 <https://github.com/new>：
- Repository name 填 `portfolio`（或任意名字）
- 选 **Public**（必须公开，否则 Pages 要付费）
- **不要**勾选 "Add a README file"（保持空仓库）
- 点 Create repository

**2. 把本地代码推上去**

GitHub 建完会显示几行命令，复制 `git remote add` 和 `git push` 那两行。或者直接在这里执行（把 `你的用户名` 换掉）：

```powershell
cd "C:\Users\Admin\Desktop\网页开发"
git remote add origin https://github.com/你的用户名/portfolio.git
git push -u origin main
```

> 第一次 push 会弹出浏览器窗口让你登录 GitHub，登录一次就好，之后不用再登。

**3. 开启 Pages**

仓库页 → `Settings` → 左侧 `Pages` → Source 选 **Deploy from a branch** →
Branch 选 **main**、目录选 **/ (root)** → 点 `Save`。

等 1–2 分钟，网址是：

```
https://你的用户名.github.io/portfolio/
```

**以后改完内容怎么更新？**

```powershell
cd "C:\Users\Admin\Desktop\网页开发"
git add .
git commit -m "更新作品"
git push
```

推送后 1 分钟左右自动生效，网址不变。

> 提示：如果提交时 Git 报 "Please tell me who you are"，执行一次
> `git config --global user.name "你的名字"` 和 `git config --global user.email "你的邮箱"`。

### 方案 C：Vercel

<https://vercel.com/new> → 导入仓库 → Framework 选 **Other** → Deploy。

> 三种方案都不需要买服务器，`_dev/` 文件夹是本地预览用的，可以不传。

---

## 四、文件结构

```
网页开发/
├── index.html              页面结构
├── assets/
│   ├── css/style.css       全部样式
│   ├── js/data.js          ★ 你只需要改这个
│   ├── js/main.js          交互逻辑
│   ├── img/hero.jpg        首屏大图
│   ├── img/portrait.jpg    关于页照片
│   └── img/work-*.jpg      作品图
└── _dev/                   本地预览脚本（不用上传）
```

---

## 五、想继续加的东西

告诉我，我可以接着加：

- **视频支持** —— 作品卡片直接放 mp4 / Bilibili / Vimeo 嵌入，悬停自动静音播放
- **中英双语切换** —— 右上角加个 中/EN 开关
- **单作品独立页面** —— 现在详情是弹层，可以改成 `work-01.html` 这样每件作品一个网址，方便分享和被搜索到
- **自定义域名** —— 绑定自己的 `yourname.com`
- **深色/浅色切换**
