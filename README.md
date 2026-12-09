# Bob 品牌家族视觉物料

Bob API、Bob Work、Bob AI Helper 三个产品共用同一个标志。这个仓库里是完整的视觉规范、全部物料文件、使用说明，以及给 AI 用的技能。

![三个产品的应用图标](family/lineup/lineup-app-icons-light-2400x900.png)

## 一个标志，三个产品

标志是字母 B，上面的空心是提示符「>」，下面的空心是光标「_」。三个产品的标志形状、比例和字体完全相同，区别只有产品名和图标底色。底色是同一个蓝色的浅、中、深三档，这样两个桌面应用并排在程序坞里时能分清。

| 产品 | 是什么 | 平台 | 图标底色 | 物料 |
|---|---|---|---|---|
| Bob API | 模型 API 平台 | 网站 [bob-api.com](https://bob-api.com) | 天蓝 `#3EA4EC` | [`products/bob-api/`](products/bob-api/) |
| Bob Work | 桌面智能体 | 桌面端（Electron），[仓库](https://github.com/d100000/BobWork) | Bob 蓝 `#1D63F0` | [`products/bob-work/`](products/bob-work/) |
| Bob AI Helper | AI 编程客户端配置工具 | 桌面端（Tauri），[仓库](https://github.com/d100000/AI-Helper) | 午夜蓝 `#14295E` | [`products/ai-helper/`](products/ai-helper/) |

## 先看这几个文件

- [`Bob-品牌家族视觉规范.html`](Bob-品牌家族视觉规范.html)：家族规范，共 11 页，下载后用浏览器打开。PDF 在 [`family/guidelines/`](family/guidelines/)
- [`overview.png`](overview.png)：家族规范的总览缩略图
- [`物料说明.html`](物料说明.html)：全部物料的目录页，按产品和类别列出每个文件的预览、尺寸和用途，下载后用浏览器打开
- [`Bob-品牌家族视觉设计.pptx`](Bob-品牌家族视觉设计.pptx)：三个产品完整的视觉设计，共 36 页，文字可以编辑
- [`使用说明.md`](使用说明.md)：每个产品要用哪些文件、拷到哪里
- 每个产品文件夹里另有一份 20 页的产品规范（HTML、PDF、每页图片）

![家族规范总览](overview.png)

## 目录

```
family/        家族共用：标志、三个产品并排图、家族颜色变量、家族规范
products/
  bob-api/     01-standard（标准版）、02-simplified（简化版）、产品规范
  bob-work/    同上
  ai-helper/   同上
shared/        字体（Montserrat，含授权文件）和生成脚本
skills/        给 AI 用的技能 bob-brand
```

每个产品有两套方案，文件夹结构和文件名完全相同：

| 文件夹 | 内容 |
|---|---|
| `logo/` | 标志、小尺寸版、字标、横版和竖版组合。每种都有彩色、反白、纯黑、纯白四版，格式有 SVG、PNG 和矢量 PDF |
| `app-icon/` | macOS 的 `AppIcon.icns`、Windows 的 `app.ico`、16 到 1024 的 PNG、黑白版、SVG 母版 |
| `tray/` | macOS 菜单栏模板图、Windows 托盘图标 |
| `web/` | `favicon.ico`、`favicon.svg`、各尺寸 PNG、`apple-touch-icon`、Android 图标、`site.webmanifest`、可以直接粘贴的 `head-snippet.html` |
| `social/` | 分享图 1200×630、GitHub 预览图、X 头图、公众号封面、主视觉、头像 |
| `hires/` | 高清图：4096px 的图标、标志和组合，3840×2160 的主视觉 |
| `thumbs/` | 缩略图 |
| `dev/` | `tokens.css`、`tokens.json`、Tailwind 预设、React 组件，以及可以直接覆盖到产品仓库的替换包 |

标准版是渐变瓷砖加实心标志，用在安装包图标、官网和分享图上。简化版是纯色瓷砖加线条标志，用在界面内、文档和单色印刷上。同一个画面只用一套。

## 下载

- 整包：点页面右上的 **Code → Download ZIP**，或者直接下载 <https://github.com/d100000/BobAIDesign/archive/refs/heads/main.zip>
- 单个文件：在仓库里点开文件后下载

## 给 AI 用的技能

[`skills/bob-brand/`](skills/bob-brand/) 是一个技能，告诉 AI 怎么选产品、方案、颜色版本和文件，以及不能做什么。

- **Claude Code**：在这个仓库里工作时会自动加载。在别的项目里用，把 `skills/bob-brand` 文件夹拷到那个项目的 `.claude/skills/`，或者拷到 `~/.claude/skills/` 让所有项目都能用。
- **Claude 应用**：把 `skills/bob-brand` 文件夹压缩成 zip，在技能管理里上传。
- **其他 AI 工具**：让它先读 `skills/bob-brand/SKILL.md`。仓库根目录的 `AGENTS.md` 已经写了这一条。

### 给外部 AI 的 Logo 使用规则

[`skills/bob-logo-rules/SKILL.md`](skills/bob-logo-rules/SKILL.md) 是单独一份、自成一体的 Logo 使用规则，给手上没有这个仓库的 AI 用（外包、合作方、聊天类 AI）。它写明了怎么选文件、从哪下载、留白和最小尺寸、不能做什么，并内嵌了标志的官方源码。三种用法任选：

- 把整份文件的内容贴给那个 AI 当提示词。
- 让它先读这个地址：`https://raw.githubusercontent.com/d100000/BobAIDesign/main/skills/bob-logo-rules/SKILL.md`
- 支持技能的工具：把 `skills/bob-logo-rules` 文件夹当技能装上。

这份规则由 `shared/source/logo-rules.template.md` 生成。要改规则，改模板后运行 `npm run rules`。

## 修改和重新生成

所有文件由 `shared/source/` 里的脚本生成，不要直接改生成出来的文件。产品的名字、底色和文案在 `shared/source/brand.mjs` 的 `PRODUCTS` 里。

```bash
npm install
```

```bash
npm run build
```

`npm run build` 会一并重新生成《物料说明.html》和 PPT；只重做这两个文件时运行 `npm run catalog` 和 `npm run deck`。需要 Node 20.11 以上、macOS 自带的 `iconutil`，以及本机装有 Google Chrome。

## 现状

- 这套方案还没有经过设计师审核。
- 三个产品里现有的图标都还没有替换。bob-api.com 现在用的是六边形 B，AI Helper 现在用的是彩色无限符号。
- AI Helper 的替换包里没有 `ios/`、`android/` 和 `dmg-background.png`。

## 授权

`shared/fonts/` 里的 Montserrat 字体使用 SIL Open Font License，授权文件在同一目录。标志和其他品牌物料没有附开源许可证，使用范围由仓库所有者决定。
