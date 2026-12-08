# 文件索引

由 `shared/source/skill-refs.mjs` 生成，不要手改。花括号表示同一个文件的多个尺寸或颜色，例如 `app-icon-{16,32}.png` 是两个文件。

路径规则：`products/<产品>/<方案>/<下面的路径>`。产品是 `bob-api`、`bob-work`、`ai-helper`；方案是 `01-standard`（标准版）或 `02-simplified`（简化版）。三个产品、两套方案的文件名完全相同，只有 `dev/` 里的平台替换包和 PDF 文件名里的产品名不同。

## 目录

- 仓库根目录
- 家族共用 `family/`
- 每个产品的方案文件夹（以 bob-work 的标准版为例）
- 各产品的平台替换包 `dev/`
- 每个产品的规范文件

## 仓库根目录

- `./`：`AGENTS.md`、`Bob-品牌家族视觉规范.html`、`Bob-品牌家族视觉设计.pptx`、`CLAUDE.md`、`overview.png`、`package.json`、`README.md`、`使用说明.md`、`物料说明.html`

## 家族共用 `family/`（52 个文件）

- `family/guidelines/`：`Bob-品牌家族视觉规范.pdf`
- `family/guidelines/pages/`：`page-{01,02,03,04,05,06,07,08,09,10,11}.png`
- `family/lineup/`：`family-banner-1280x640.png`、`family-og-1200x630.png`、`lineup-app-icons-{dark,light}-2400x900.png`、`lineup-lockups-{dark,light}-1600x900.png`
- `family/mark/png/`：`mark-{black,color,reverse,white}-{256,1024}.png`、`mark-line-{black,color,reverse,white}-{256,1024}.png`
- `family/mark/svg/`：`mark-{black,color,reverse,white}.svg`、`mark-line-{black,color,reverse,white}.svg`、`mark-line-micro-{black,color,reverse,white}.svg`、`mark-micro-{black,color,reverse,white}.svg`
- `family/tokens/`：`family.css`、`products.json`

## 每个产品的方案文件夹（每套约 224 个文件）

- `app-icon/macos/`：`app-icon-macos-1024.png`、`AppIcon.icns`
- `app-icon/macos/AppIcon.iconset/`：`icon_16x16.png`、`icon_32x32.png`、`icon_128x128.png`、`icon_256x256.png`、`icon_512x512.png`、`icon_16x16@2x.png`、`icon_32x32@2x.png`、`icon_128x128@2x.png`、`icon_256x256@2x.png`、`icon_512x512@2x.png`
- `app-icon/pdf/`：`bob-work-app-icon.pdf`
- `app-icon/png/`：`app-icon-{16,24,32,48,64,128,256,512,1024}.png`、`app-icon-{black,white}-{256,1024}.png`
- `app-icon/svg/`：`app-icon-{black,white}.svg`、`app-icon-macos.svg`、`app-icon-master.svg`、`app-icon-micro.svg`、`app-icon-round.svg`、`app-icon-windows.svg`
- `app-icon/windows/`：`app-icon-windows-{16,24,32,48,64,128,256,1024}.png`、`app.ico`
- `dev/react/`：`BobMark.tsx`
- `dev/tokens/`：`tailwind.preset.cjs`、`tokens.css`、`tokens.json`
- `hires/`：`app-icon-4096.png`、`app-icon-macos-4096.png`、`keyvisual-3840x2160.png`、`lockup-horizontal-{black,color,reverse,white}-4096w.png`、`lockup-stacked-{black,color,reverse,white}-4096h.png`、`mark-{black,color,white}-4096h.png`、`wordmark-ink-4096w.png`
- `logo/pdf/`：`bob-work-logos-standard.pdf`
- `logo/png/`：`lockup-horizontal-{black,color,reverse,white}-{64,128,256}.png`、`lockup-horizontal-tile-{black,color,reverse,white}-{64,128,256}.png`、`lockup-stacked-{black,color,reverse,white}-{128,256,512}.png`、`mark-{black,color,reverse,white}-{64,128,256,512,1024}.png`、`mark-micro-{black,color,reverse,white}-{16,24,32,48}.png`、`wordmark-{black,ink,reverse,white}-{48,96,192}.png`
- `logo/svg/`：`lockup-horizontal-{black,color,reverse,white}.svg`、`lockup-horizontal-tile-{black,color,reverse,white}.svg`、`lockup-stacked-{black,color,reverse,white}.svg`、`mark-{black,color,reverse,white}.svg`、`mark-micro-{black,color,reverse,white}.svg`、`wordmark-{black,ink,reverse,white}.svg`
- `social/`：`avatar-circle-{400,1024}.png`、`avatar-square-{400,1024}.png`、`github-social-1280x640.png`、`keyvisual-1920x1080.png`、`og-image-1200x630.png`、`wechat-cover-900x383.png`、`x-header-1500x500.png`
- `thumbs/`：`app-icon-{64,128,256}.png`、`lockup-horizontal-on-{dark,light}-480x270.png`、`lockup-stacked-on-{dark,light}-320.png`、`mark-on-{dark,light}-256.png`
- `tray/macos/`：`trayTemplate.png`、`trayTemplate.svg`、`trayTemplate@{2,3}x.png`
- `tray/windows/`：`tray-{16,20,24,32,40,48,64}.png`、`tray.ico`
- `web/`：`android-chrome-192x192.png`、`android-chrome-512x512.png`、`apple-touch-icon.png`、`browserconfig.xml`、`favicon-16x16.png`、`favicon-32x32.png`、`favicon-48x48.png`、`favicon-96x96.png`、`favicon.ico`、`favicon.svg`、`head-snippet.html`、`maskable-icon-192x192.png`、`maskable-icon-512x512.png`、`mstile-150x150.png`、`og-image.png`、`safari-pinned-tab.svg`、`site.webmanifest`

## 各产品的平台替换包 `dev/`

### Bob API（网站）

- `dev/site-resources/`：`favicon.ico`、`logo-1024.png`、`logo.png`、`og-image.jpg`

### Bob Work（桌面端（Electron））

- `dev/desktop-resources/`：`icon-macos.png`、`icon-macos.svg`、`icon-windows.png`、`icon-windows.svg`、`icon.png`、`icon.svg`、`tray-windows.ico`

### Bob AI Helper（桌面端（Tauri））

- `dev/public/`：`brand-logo-darkmode.png`、`brand-logo.png`、`favicon.ico`、`logo.png`
- `dev/tauri-icons/`：`32x32.png`、`64x64.png`、`128x128.png`、`128x128@2x.png`、`icon.icns`、`icon.ico`、`icon.png`、`Square30x30Logo.png`、`Square44x44Logo.png`、`Square71x71Logo.png`、`Square89x89Logo.png`、`Square107x107Logo.png`、`Square142x142Logo.png`、`Square150x150Logo.png`、`Square284x284Logo.png`、`Square310x310Logo.png`、`StoreLogo.png`
- `dev/tauri-icons/tray/macos/`：`statusbar_template_3x.png`、`statusTemplate.png`、`statusTemplate@2x.png`

## 每个产品的规范文件

- `products/bob-api/`：`Bob-API-品牌视觉规范.html`（20 页）、`overview.png`、`README.md`、`guidelines/Bob-API-品牌视觉规范.pdf`、`guidelines/pages/page-{01…20}.png`
- `products/bob-work/`：`Bob-Work-品牌视觉规范.html`（20 页）、`overview.png`、`README.md`、`guidelines/Bob-Work-品牌视觉规范.pdf`、`guidelines/pages/page-{01…20}.png`
- `products/ai-helper/`：`Bob-AI-Helper-品牌视觉规范.html`（20 页）、`overview.png`、`README.md`、`guidelines/Bob-AI-Helper-品牌视觉规范.pdf`、`guidelines/pages/page-{01…20}.png`
