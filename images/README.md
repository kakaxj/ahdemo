# 图片索引

按「所属页面 / 位置」组织。要换成自己的图，**替换同名文件即可，代码一行都不用改**。

> 内页 banner 的 `background-size` 是 `contain`，横幅图宽高比请接近 **2.96:1**，否则两侧会露底色。


## `images/icons/` — 全站通用图标（导航、页脚、按钮、标题角标）

| 文件 | 用在哪里 |
|---|---|
| `back-to-top.svg` | 全站 |
| `calendar.svg` | media-listing |
| `contact-address-red.svg` | contact |
| `contact-address.svg` | 全站 |
| `contact-email-red.svg` | contact、fund、recruitment |
| `contact-email.svg` | 全站 |
| `contact-fax-red.svg` | contact |
| `contact-fax.svg` | 全站 |
| `contact-tel-red.svg` | contact |
| `contact-tel.svg` | 全站 |
| `corner-bottom-left.png` | business、fund |
| `corner-bottom-right.png` | business、contact、fund |
| `corner-top-left.png` | business、fund、overview、recruitment、worklife |
| `corner-top-right.png` | 全站 |
| `lang-arrow.svg` | 全站 |
| `lightbox-close.svg` | 全站 |
| `logo-sticky.svg` | 全站 |
| `logo.svg` | 全站 |
| `nav-submenu-arrow.png` | 全站 |
| `pdf.png` | 预留 |
| `slider-arrow-left.svg` | index、worklife |
| `slider-arrow-right.svg` | index、worklife |
| `social-linkedin.svg` | 全站 |
| `social-wechat.svg` | 全站 |
| `tick-red.png` | fund |
| `video-play.png` | worklife |

## `images/shared/` — 全站共用（页脚背景、二维码）

| 文件 | 用在哪里 |
|---|---|
| `footer-bg.jpg` | 全站 |
| `footer-qrcode.jpg` | 全站 |

## `images/home/` — 首页 index.html

| 文件 | 用在哪里 |
|---|---|
| `hero-slide-1.jpg` | index |
| `hero-slide-2.jpg` | index |
| `hero-slide-3.jpg` | index |
| `intro.jpg` | index |

## `images/about/` — 公司简介 overview.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | overview |
| `section-1.jpg` | overview |

## `images/business/` — 公司业务 business.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | business |
| `section-1-capital-markets.jpg` | business |
| `section-2-global-markets.jpg` | business |
| `section-3-asset-management.jpg` | business |

## `images/fund/` — 基金 fund.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | fund |
| `section-1.jpg` | fund |

## `images/transactions/` — 交易动态 transactions.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | transactions |
| `client-logo.png` | transactions |

## `images/news/` — 新闻 media-listing.html

| 文件 | 用在哪里 |
|---|---|
| `banner.png` | media-listing |

## `images/team/` — 管理团队 management-listing.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | management-listing |
| `portrait-1.jpg` | management-listing |
| `portrait-2.jpg` | management-listing |
| `portrait-3.jpg` | management-listing |
| `portrait-4.jpg` | management-listing |
| `portrait-5.jpg` | management-listing |
| `portrait-6.jpg` | management-listing |

## `images/worklife/` — 工作与生活 worklife.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | worklife |
| `gallery-1.jpg` | worklife |
| `gallery-2.jpg` | worklife |
| `gallery-3.jpg` | worklife |
| `gallery-4.jpg` | worklife |
| `gallery-5.jpg` | worklife |
| `gallery-6.jpg` | worklife |
| `heading-1.jpg` | worklife |
| `heading-2.jpg` | 预留 |
| `heading-3.jpg` | 预留 |
| `video-thumb-1.jpg` | worklife |
| `video-thumb-2.jpg` | 预留 |

## `images/contact/` — 联络我们 contact.html

| 文件 | 用在哪里 |
|---|---|
| `photo-1.jpg` | contact |
| `photo-2.jpg` | contact |
| `photo-3.jpg` | contact |

## `images/careers/` — 招贤纳士 recruitment.html

| 文件 | 用在哪里 |
|---|---|
| `banner.jpg` | recruitment |
| `photo-1.jpg` | recruitment |
| `photo-2.jpg` | recruitment |

共 68 个文件。


## 说明

- **人物头像** `team/portrait-1..6.jpg`：管理团队有 13 张卡片，循环复用这 6 张占位图。
  换成真人照片时，若要每人一张，需在 `css/site.webflow.css` 搜索 `.manage_img_p.p1` ~ `.p13`
  分别指向新文件，并在 `management-listing.html` 里改对应的内联 `background-image`。
- **相册** `worklife/gallery-1..6.jpg`：主图轮播和下方缩略图条共用同一组文件。
- **图标为 SVG**：`icons/` 下多为矢量图标，可直接用文本编辑器改颜色（搜 `fill=`）。
  带 `-red` 后缀的是浅色背景版本，不带的是深色背景版本（白色），两者成对使用。
