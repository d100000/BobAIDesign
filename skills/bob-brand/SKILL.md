---
name: bob-brand
description: Bob 品牌家族（Bob API / bob-api.com、Bob Work、Bob AI Helper）的标志、图标、颜色和字体怎么用。只要任务涉及这三个产品的 logo、应用图标、favicon、托盘图标、分享图、品牌色、设计变量、官网或界面里的标志，或者要做带 Bob 品牌的页面、文档、PPT、海报、README，就先读这个技能，哪怕用户只说了「放个 logo」「换个图标」「用我们的蓝色」。Use for any Bob API, Bob Work or AI Helper logo, app icon, favicon, brand color or brand asset request.
---

# Bob 品牌家族物料

Bob API、Bob Work、Bob AI Helper 三个产品共用同一个标志：字母 B，上面的空心是提示符「>」，下面的空心是光标「_」。物料全部是现成的文件，你的工作是选对文件并放到对的位置，不是重新画。

自己画的标志哪怕只差一点，放在真标志旁边也看得出来，所以不要手写 SVG 路径去「还原」标志，也不要用字体打产品名来代替字标。

## 第一步：找到物料

物料仓库是 `https://github.com/d100000/BobAIDesign`。

1. 如果这个技能就在物料仓库里（路径是 `skills/bob-brand/`），仓库根目录就是技能目录往上两级。
2. 否则先在本机找克隆下来的仓库：搜索名为 `BobAIDesign` 的文件夹，或者文件 `Bob-品牌家族视觉规范.html`。
3. 都没有就克隆：`git clone https://github.com/d100000/BobAIDesign.git`。只要一两个文件时，可以直接下载 `https://raw.githubusercontent.com/d100000/BobAIDesign/main/<路径>`（路径里的中文要做 URL 编码）。

找不到物料时告诉用户，不要凭记忆生成替代品。

## 第二步：定产品、方案、颜色

路径规则是 `products/<产品>/<方案>/<类别>/<文件>`。三个产品、两套方案的文件名完全相同。

**产品**

| 产品 | 路径名 | 全名 | 图标底色 | 平台 |
|---|---|---|---|---|
| Bob API | `bob-api` | Bob API | 天蓝 | 网站 bob-api.com |
| Bob Work | `bob-work` | Bob Work | Bob 蓝 | 桌面端（Electron） |
| AI Helper | `ai-helper` | Bob AI Helper | 午夜蓝 | 桌面端（Tauri） |

用户没说是哪个产品时，从当前项目判断（仓库名、package.json、tauri.conf.json）；判断不出来就问。只代表整个家族时用 `family/mark/`。

**方案**

- `01-standard` 标准版：渐变瓷砖、实心标志。用在安装包图标、官网、应用商店、分享图、发布物料。
- `02-simplified` 简化版：纯色瓷砖、线条标志，没有渐变和投影。用在产品界面内、文档、合作方联合标识、单色印刷。

同一个画面只用一套。拿不准用标准版。

**颜色版本**（文件名结尾）

- `color`：浅色底。
- `reverse`：深色底、照片上。
- `black` / `white`：只能用一种颜色时。

不带底色的标志在三个产品里完全一样（Bob 蓝、黑、白）。产品底色只出现在图标瓷砖、带图标的组合和分享图上，所以不要把标志本身染成天蓝或午夜蓝。

**尺寸**：24px 及以下用 `mark-micro-*`，它是专门按像素画的小尺寸版，直接缩小普通版会糊。

## 第三步：按需求取文件

下面的路径相对 `products/<产品>/<方案>/`。

| 需求 | 文件 |
|---|---|
| 页头、文档里的标志加产品名 | `logo/svg/lockup-horizontal-{color,reverse}.svg` |
| 带图标瓷砖的横版（下载页、合作方列表） | `logo/svg/lockup-horizontal-tile-*.svg` |
| 方形版位、启动页 | `logo/svg/lockup-stacked-*.svg` |
| 只要标志 | `logo/svg/mark-*.svg`，小尺寸用 `mark-micro-*.svg` |
| 只要产品名 | `logo/svg/wordmark-{ink,reverse,black,white}.svg` |
| PNG | `logo/png/` 里同名加尺寸，例如 `lockup-horizontal-color-256.png` |
| 印刷、发给设计师 | `logo/pdf/<产品>-logos-<方案>.pdf` |
| macOS 应用图标 | `app-icon/macos/AppIcon.icns`、`AppIcon.iconset/` |
| Windows 应用图标 | `app-icon/windows/app.ico` |
| Linux、通用 PNG | `app-icon/png/app-icon-{16…1024}.png` |
| 菜单栏、托盘 | `tray/macos/trayTemplate*.png`、`tray/windows/tray.ico` |
| 网站图标整套 | `web/` 整个文件夹，加 `web/head-snippet.html` |
| 分享图 | `social/og-image-1200x630.png`、`github-social-1280x640.png`、`x-header-1500x500.png`、`wechat-cover-900x383.png` |
| 头像 | `social/avatar-{square,circle}-{400,1024}.png` |
| 高清大图 | `hires/`（4096px，主视觉 3840×2160） |
| 缩略图 | `thumbs/` |
| 颜色、字体变量 | `dev/tokens/tokens.css`、`tokens.json`、`tailwind.preset.cjs` |
| React 里的标志 | `dev/react/BobMark.tsx` |
| 直接覆盖到产品仓库的替换包 | Bob API：`dev/site-resources/`；Bob Work：`dev/desktop-resources/`；AI Helper：`dev/tauri-icons/`、`dev/public/` |
| 三个产品并排 | `family/lineup/` |
| 给人看的全部物料目录 | 仓库根目录的 `物料说明.html`（按产品和类别列出每个文件，带预览） |
| 把 Logo 规则交给手上没有仓库的 AI | 仓库的 `skills/bob-logo-rules/SKILL.md`（单文件，可以直接当提示词） |
| 介绍品牌的 PPT | 仓库根目录的 `Bob-品牌家族视觉设计.pptx`（36 页，文字可编辑）。要做新的带品牌的 PPT 时，从它的版式和配色改 |

完整的文件清单在 `references/file-index.md`。找不到想要的尺寸时先查它，再考虑从 SVG 导出。

## 颜色和字体

- 品牌主色是 Bob 蓝 `#1D63F0`，用在链接、主要按钮和焦点上。界面以黑白灰为主。
- 光标青 `#34C4FF` 只出现在标志的光标里和深色底上的少量强调。它在白底上对比度不够，不能做文字。
- 品牌字体是 Montserrat（`shared/fonts/`），只用于英文和数字标题。中文和界面文字用系统字体。
- 写样式时优先用 `tokens.css` 里的 `--bw-*` 变量，不要把色值写死。

完整的色阶、对比度和字号表在 `references/tokens.md`。

## 各平台怎么落地

每个产品要改哪些文件、拷到哪里，见 `references/usage.md`。给产品换图标、接入网站图标或做三个产品并排的版面前先读它。

## 不要这样做

- 不要拉伸、旋转、加描边、加投影，也不要换成规定以外的颜色。
- 不要把一个产品的底色用到另一个产品上，不要自己调新的底色。
- 不要在同一个画面里混用标准版和简化版。
- 标志四周至少留一个字标大写字母高度的空白；横版组合的宽度不小于 96px，再小就只用标志。
- 三个产品一起出现时，顺序是 Bob API、Bob Work、Bob AI Helper，图标一样大。

## 需要改物料时

所有文件由 `shared/source/` 里的脚本生成。要改颜色、形状、产品名或文案，改脚本（产品配置在 `brand.mjs` 的 `PRODUCTS`）后运行 `npm install` 和 `npm run build`，不要直接改生成出来的文件，否则下次生成会被覆盖。需要 macOS 的 `iconutil` 和 Google Chrome。

## 交付前检查

- 用的是文件，不是自己画的或自己打的字。
- 产品、方案、颜色版本和底色对得上。
- 24px 及以下用了小尺寸版。
- 告诉用户用了哪些文件、放在了哪里。
