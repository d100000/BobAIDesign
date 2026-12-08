# 使用说明

三个产品共用同一个标志。用之前先定三件事，路径就确定了：

```
products/<产品>/<方案>/<类别>/<文件>
```

| 要定的事 | 可选项 | 怎么选 |
|---|---|---|
| 产品 | `bob-api`、`bob-work`、`ai-helper` | 给哪个产品用就选哪个。只代表整个家族、不特指某个产品时，用 `family/mark/` |
| 方案 | `01-standard`（标准版）、`02-simplified`（简化版） | 标准版用在安装包图标、官网、应用商店、分享图。简化版用在产品界面内、文档、单色印刷、很小的尺寸。同一个画面只用一套，拿不准用标准版 |
| 颜色版本 | `color`、`reverse`、`black`、`white` | 浅色底用 `color`，深色底或照片上用 `reverse`，只能印一种颜色时用 `black` 或 `white` |

三个产品、两套方案的文件名完全相同，换产品只需要换路径里的产品名。

想先整体看一遍时，打开仓库根目录的两个文件：《物料说明.html》按产品和类别列出全部文件，带预览图；《Bob-品牌家族视觉设计.pptx》是三个产品完整的视觉设计，共 36 页，可以直接拿去讲或者改。

## 三个产品的区别

| 产品 | 全名 | 图标底色 | 平台 | 物料 |
|---|---|---|---|---|
| Bob API | Bob API | 天蓝 `#3EA4EC` | 网站 bob-api.com | `products/bob-api/` |
| Bob Work | Bob Work | Bob 蓝 `#1D63F0` | 桌面端（Electron） | `products/bob-work/` |
| AI Helper | Bob AI Helper | 午夜蓝 `#14295E` | 桌面端（Tauri） | `products/ai-helper/` |

不带底色的标志三个产品完全一样（Bob 蓝、黑、白），不随产品变色。

## Bob API（bob-api.com 网站）

下面的路径都相对 `products/bob-api/01-standard/`。

1. **浏览器图标**：把 `web/` 里的文件放到站点根目录，再把 `web/head-snippet.html` 的内容放进 `<head>`。
2. **bob-api 仓库**：把 `dev/site-resources/` 里的 `logo.png`、`favicon.ico`、`og-image.jpg` 覆盖到仓库的 `web/public/`，文件名一致。
3. **后台 Logo 地址**：把 `dev/site-resources/logo-1024.png` 上传到图床，把地址填进后台「系统设置」的 Logo。
4. **页头**：浅色页头用 `logo/svg/lockup-horizontal-color.svg`，深色页头用 `lockup-horizontal-reverse.svg`。
5. **分享图**：`social/og-image-1200x630.png`；公众号封面用 `social/wechat-cover-900x383.png`。
6. **界面颜色**：`dev/tokens/tokens.css`。`--bw-product` 是天蓝，和官网现在的主色一致；`--bw-brand` 是 Bob 蓝。

## Bob Work（桌面端，Electron）

下面的路径都相对 `products/bob-work/01-standard/`。

1. **应用图标**：把 `dev/desktop-resources/` 里的文件覆盖到 `harness/apps/desktop/resources/`，文件名一致。
2. **安装包**：macOS 用 `app-icon/macos/AppIcon.icns`，Windows 用 `app-icon/windows/app.ico`，Linux 用 `app-icon/png/app-icon-{512,1024}.png`。
3. **菜单栏和托盘**：macOS 用 `tray/macos/trayTemplate.png`（同目录的 @2x、@3x 一起拷），文件名以 Template 结尾，系统会自动适配深浅色。Windows 用 `tray/windows/tray.ico`。
4. **界面里的标志**：用 `dev/react/BobMark.tsx`。24px 及以下会自动换成小尺寸版，颜色跟随文字颜色。
5. **项目首页**：同 Bob API 的第 1 步，用 `web/`。
6. **GitHub 仓库预览图**：`social/github-social-1280x640.png`。

## Bob AI Helper（桌面端，Tauri）

下面的路径都相对 `products/ai-helper/01-standard/`。

1. **应用图标**：把 `dev/tauri-icons/` 里的文件覆盖到 `src-tauri/icons/`，文件名一致，`tauri.conf.json` 里的 `bundle.icon` 不用改。
2. **界面和 README 里的标志**：把 `dev/public/` 里的 `logo.png`、`brand-logo.png`、`brand-logo-darkmode.png`、`favicon.ico` 覆盖到 `public/`。
3. **菜单栏**：`dev/tauri-icons/tray/macos/` 里是黑色模板图，代码里要设 `icon_as_template(true)`。
4. **官网 helper.bob-api.com**：同 Bob API 的第 1 步，用 `web/`。
5. 替换包里没有 `ios/`、`android/` 和 `dmg-background.png`。需要时从 `app-icon/svg/app-icon-master.svg` 导出。

## 通用做法

- **文档、PPT、海报**：用 `logo/png/lockup-horizontal-color-256.png`，或者更清晰的 `hires/lockup-horizontal-color-4096w.png`。深色页面换成 `reverse`。
- **发给设计师或印刷厂**：用 `logo/pdf/` 里的矢量 PDF，或 `logo/svg/`。
- **社交媒体头像**：`social/avatar-square-1024.png`、`social/avatar-circle-1024.png`。
- **很小的图标（24px 及以下）**：用 `logo/svg/mark-micro-*.svg`，它是专门按像素画的小尺寸版。
- **颜色和字体**：`dev/tokens/` 里有 `tokens.css`、`tokens.json`、`tailwind.preset.cjs`。字体文件在 `shared/fonts/`。

## 三个产品一起出现

- 顺序固定为 Bob API、Bob Work、Bob AI Helper。
- 三个图标一样大，图标之间至少留半个图标宽。
- 现成的并排图在 `family/lineup/`。
- Bob Work 和 Bob AI Helper 要说明归属时，在关于页或页脚写一行「Bob API 出品」，不要拼进标志里。

## 不要这样做

- 不要自己重画标志，或者用字体重新打产品名。一律用文件。
- 不要拉伸、旋转、加描边、加投影，也不要换成规定以外的颜色。
- 不要把一个产品的底色用到另一个产品上，不要自己调第四种底色。
- 不要在同一个画面里混用标准版和简化版。
- 标志四周至少留出一个字标大写字母高度的空白。横版组合的宽度不小于 96px。

## 修改和重新生成

所有文件都由 `shared/source/` 里的脚本生成。要改颜色、形状、产品名或文案，改脚本后重新生成，不要直接改生成出来的文件。产品的名字、底色和文案在 `shared/source/brand.mjs` 的 `PRODUCTS` 里。

```bash
npm install
```

```bash
npm run build
```

只生成一个产品时运行 `npm run build -- bob-api`。《物料说明.html》和 PPT 也会一并重新生成，只重做它们时运行 `npm run catalog` 和 `npm run deck`。需要 Node 20.11 以上、macOS 自带的 `iconutil`，以及本机装有 Google Chrome。
