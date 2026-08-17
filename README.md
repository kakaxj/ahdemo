# 企业站复刻（占位内容版）

原站是 Webflow 导出的静态页面。本目录保留了原站的 **DOM 结构、class 名、CSS**，
把所有文案和图片换成了占位内容，用于学习页面结构与交互实现。

## 怎么看

解压后直接双击 `index.html`，浏览器打开即可。不需要服务器、不需要联网。

## 目录

```
index.html              首页（轮播 + 三栏业务）
overview.html           公司简介
business.html           公司业务（图文左右交错）
fund.html               基金介绍
transactions.html       交易动态（四列卡片网格）
media-listing.html      新闻列表（70/30 + 年份归档侧栏）
management-listing.html 管理团队（人物卡片）
worklife.html           工作与生活（主图轮播 + 缩略图条 + 视频区）
contact.html            联络我们
recruitment.html        招贤纳士

css/normalize.css       浏览器默认样式重置
css/webflow.css         Webflow 组件基础样式（w-slider / w-nav / w-dropdown 等）
css/site.webflow.css    本站设计样式（原站样式表，仅删除了缺失的字体声明）
js/site.js              交互脚本（原生 JS，无 jQuery）
images/                 占位图片资源（按页面分目录，见 images/README.md）
  icons/                全站通用图标
  shared/               页脚背景、二维码
  home/ about/ business/ fund/ transactions/
  news/ team/ worklife/ contact/ careers/   各页面配图
```

## 关于 Webflow 的 class 约定

看懂这几个前缀，就能读懂任何 Webflow 导出的页面：

| class | 作用 |
|---|---|
| `w-slider` / `w-slider-mask` / `w-slide` | 轮播容器 / 视窗 / 单张幻灯片 |
| `w-slider-nav` / `w-slider-dot` | 圆点导航，当前项加 `w-active` |
| `w-slider-arrow-left/right` | 左右箭头 |
| `w-nav` / `w-nav-menu` / `w-nav-button` | 导航栏 / 菜单 / 移动端汉堡按钮 |
| `w-dropdown` / `w-dropdown-toggle` / `w-dropdown-list` | 下拉菜单，展开时加 `w--open` |
| `w--current` | 当前页 / 当前项 |
| `data-ix="..."` | Webflow 的动效标记，如 `fade-up-5vw-800ms-d200` |

`data-ix` 的命名可以直接读出动效参数：`fade-up`（向上淡入）+ `5vw`（位移量）
+ `800ms`（时长）+ `d200`（延迟 200ms）。`js/site.js` 就是按这个规则解析的。

## 交互是怎么实现的

原站依赖 `webflow.js`，本复刻用 `js/site.js` 重写，包含七块：

1. 下拉菜单（悬停 / 点击 / 键盘 Esc）
2. 移动端汉堡菜单
3. 滚动吸顶导航（`#stickyNav` 超过阈值加 `.sticky`）
4. 轮播引擎（自动播放、箭头、圆点、触摸滑动、缩略图联动）
5. 滚动进场动效（IntersectionObserver，尊重 `prefers-reduced-motion`）
6. 弹窗（使用条款 / 隐私政策 / 视频），以及基金页的免责声明门禁
7. 平滑滚动锚点

### 弹窗有两类，行为不同

`fund.html` 顶部的 `.lb_wrapper` 是**免责声明门禁**：CSS 里默认就是 `display: flex`，
页面一打开就挡住内容，必须点「接受」（`data-ix="lb-close"`）才关闭。
它刻意不支持 Esc 和点遮罩关闭 —— 这类合规确认需要用户明确操作。

其余弹窗（`.terms_lb_wrapper`、`.piracy_lb_wrapper`、`.lb_video_wrapper`）默认
`display: none`，由按钮打开，支持 X 按钮、点遮罩、Esc 三种关闭方式。

### 轮播里两个容易踩的坑

**幻灯片高度靠宽高比撑起。** `.slide` 用的是 `padding-top: 50%` 而不是固定高度。
如果为了做淡入淡出把幻灯片设成 `position: absolute`，它会脱离文档流，
整个轮播高度塌成 0，banner 直接消失。本项目改用 CSS Grid 把所有幻灯片叠在
同一格（`grid-area: 1 / 1`），既能叠加淡入淡出，又保留内容高度。

**一屏显示多张时不能整屏翻页。** worklife 的缩略图条每张宽 23%，一屏显示 4 张。
位移必须按 `offsetLeft` 的实际偏移量计算，并对末尾做边界钳制，
否则会滑过头露出空白。见 `site.js` 里的 `multiVisible()` 和 `render()`。

## 想替换成自己的内容

- **改文字**：直接编辑 HTML 里的文本，结构别动。
- **改图片**：图片按所属页面分在 `images/` 的子目录里，文件名标明了用途
  （如 `business/section-1-capital-markets.jpg`）。替换同名文件即可，代码不用改。
  完整对照表见 `images/README.md`。
  注意内页 banner 的 `background-size` 是 `contain` 而非 `cover`，
  图片宽高比要接近 **2.96:1**，否则两侧会露出底色。
- **改配色**：主色 `#ce323a`（红）、`#b99b5e`（金）、`#f2eee7`（米底），
  在 `css/site.webflow.css` 里全局搜索替换。
- **加页面**：复制任一内页，替换 `<title>`、banner 的 class 和主体内容区即可，
  导航和页脚代码是各页重复的，改导航要每页都改。

## 已知差异

- 原站使用 Gotham 字体（未提供字体文件），已删除对应 `@font-face`，
  浏览器回退到系统无衬线字体，字形与原站不同。
- 所有图片为程序生成的占位图，非原站素材。
- 详情页（人物详情、新闻详情）原站未提供，相关链接指向 `#`。
