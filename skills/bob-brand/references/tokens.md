# 颜色、字体和设计变量

由 `shared/source/skill-refs.mjs` 生成，不要手改。每个产品的 CSS 变量、JSON 和 Tailwind 预设在 `products/<产品>/<方案>/dev/tokens/`。

## 产品底色

| 产品 | 底色 | 标准版渐变（135°） | 简化版纯色 | 标准版光标 | 白色在纯色上的对比度 |
|---|---|---|---|---|---|
| Bob API | 天蓝 | #74C8FF → #3EA4EC → #1C74D8 | #2B8CE6 | #2D74F7 → #1D63F0 | 3.5 |
| Bob Work | Bob 蓝 | #4FA0FF → #1D63F0 → #0B34B4 | #1D63F0 | #63DDFF → #34C4FF | 5.13 |
| Bob AI Helper | 午夜蓝 | #2A4C92 → #14295E → #0A1433 | #0B1F4D | #63DDFF → #34C4FF | 15.94 |

底色只用在图标瓷砖、带图标的组合和分享图上。不带底色的标志永远是 Bob 蓝 #1D63F0（标准版的光标是 #34C4FF）、黑或白。

## 品牌色

- Bob 蓝：`50` #EEF4FF · `100` #DCE7FF · `200` #BCD2FF · `300` #8DB4FF · `400` #5A92FF · `500` #3478F6 · `600` #1D63F0 · `700` #154FCC · `800` #1340A3 · `900` #12357F · `950` #0B1F4D
- 光标青：`100` #D9F7FF · `300` #8EEBFF · `400` #63DDFF · `500` #34C4FF · `600` #0EA5E0 · `700` #0A7FB0
- 中性灰：`0` #FFFFFF · `50` #F9FAFB · `100` #EBEEF2 · `200` #E1E5EE · `300` #CFD3D6 · `400` #ADB2B8 · `500` #979DA6 · `600` #81858C · `700` #61666B · `800` #353638 · `900` #1B1B1C · `950` #151517 · `1000` #0F1115
- 墨色 #0F1115 · 深色底 #0A0A0A · 成功 #22C55E · 提醒 #F59E0B · 错误 #EC1313（深色 #F25A5A）· 完成 #7C3AED（深色 #A78BFA）

界面以黑白灰为主。Bob 蓝 600 用在品牌、链接、焦点和主要按钮上。光标青只出现在标志的光标里，以及深色底上的少量强调。

## 对比度

| 组合 | 对比度 |
|---|---|
| 白字 / Bob 蓝 600 | 5.13 |
| Bob 蓝 600 / 白底 | 5.13 |
| 墨色 / 白底 | 18.9 |
| 次要文字 neutral-700 / 白底 | 5.8 |
| Bob 蓝 400 / 深色底 1000 | 6.29 |
| 次要文字 neutral-400 / 深色底 | 8.85 |
| 光标青 500 / 深色底 | 9.44 |
| 光标青 700 / 白底 | 4.49 |
| 光标青 500 / 白底（仅装饰） | 2 |

4.5 以上可以做正文；3 以上只做 24px 以上的标题或图形；更低的只能做装饰。

## 字体

- 品牌字体：Montserrat 300 / 400 / 500（`shared/fonts/`，SIL OFL 授权）。字标是 Montserrat Medium 转曲，不要用字体重新打字。
- 界面字体：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif`
- 等宽字体：`"SF Mono", "JetBrains Mono", "Fira Code", Consolas, Menlo, "PingFang SC", "Microsoft YaHei", monospace`

| 样式 | 字体 | 字号 / 行高 | 字重 | 用途 |
|---|---|---|---|---|
| display-xl | Montserrat | 56 / 64 | 500 | 发布会、主视觉标题 |
| display | Montserrat | 40 / 52 | 400 | 官网首屏标题 |
| title-1 | 界面 | 28 / 36 | 600 | 页面标题 |
| title-2 | 界面 | 20 / 28 | 600 | 区块标题 |
| title-3 | 界面 | 16 / 24 | 600 | 卡片标题 |
| body | 界面 | 14 / 22 | 400 | 正文 |
| body-sm | 界面 | 13 / 20 | 400 | 说明文字 |
| caption | 界面 | 12 / 16 | 500 | 标签、注释 |
| code | 等宽 | 13 / 20 | 400 | 代码、命令 |

## 圆角、间距、图标、动效

- 圆角（px）：xs 4 · sm 8 · md 12 · lg 16 · xl 20 · panel 28 · pill 999
- 间距（px，4 的倍数）：4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96
- 线条图标：24 格，线宽 1.75，圆头圆角，四周留 2–3 的空白
- 动效：缓动 cubic-bezier(0.4, 0, 0.2, 1)；光标闪烁 1.06 秒一个周期、硬切，只在「正在工作」时出现

## CSS 变量

`tokens.css` 里的变量以 `--bw-` 开头：`--bw-brand`、`--bw-product`（本产品底色）、`--bw-bg`、`--bw-text`、`--bw-text-muted`、`--bw-border`、`--bw-link`、`--bw-focus`、`--bw-blue-600`、`--bw-cyan-500`、`--bw-radius-md`、`--bw-space-4` 等，自带深色模式（`[data-theme="dark"]` 或系统设置）。三个产品一起用时再引入 `family/tokens/family.css`（`--bob-api-flat`、`--bob-work-tile` 等）。
