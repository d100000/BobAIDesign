// Bob 品牌家族常量：产品、颜色、字标。三个产品、两套方案共用。
// 用环境变量 BOB_PRODUCT 选择产品：bob-api、bob-work、ai-helper（默认 bob-work）。
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'

export const ROOT = path.resolve(import.meta.dirname, '../..')

/** 先用仓库自己的 node_modules（npm install）；没有时用 BOB_HARNESS 指向的 harness 目录里的依赖。 */
const local = createRequire(path.join(ROOT, 'package.json'))
export function dep(name) {
  try { return local(name) } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e }
  const pnpm = process.env.BOB_HARNESS && path.join(process.env.BOB_HARNESS, 'node_modules/.pnpm')
  const dir = pnpm && fs.existsSync(pnpm) && fs.readdirSync(pnpm).find(d => d.startsWith(name + '@'))
  if (!dir) throw new Error(`找不到 ${name}：先在仓库根目录运行 npm install，或把 BOB_HARNESS 设成已经 pnpm install 过的 harness 目录`)
  return createRequire(path.join(pnpm, dir, 'node_modules/'))(name)
}

const CYAN = ['#63DDFF', '#34C4FF']
const pre = (title, text) => `<div class="mini-title">${title}</div><pre>${text}</pre>`

/**
 * 三个产品共用同一个标志。区别只有三处：产品名（字标）、图标底色（同一个蓝色的浅、中、深三档）、光标颜色。
 * tile 是标准版瓷砖渐变，flat 是简化版纯色瓷砖，cursor 是标准版瓷砖里光标的渐变。
 * apply 是落地清单：用在哪、用哪个文件（相对 products/<产品>/01-standard/）。
 */
export const PRODUCTS = {
  'bob-api': {
    slug: 'bob-api', name: 'Bob API', short: 'Bob API', file: 'Bob-API', role: '模型 API 平台', platform: 'web', platformName: '网站',
    url: 'https://bob-api.com', tone: '天蓝', cursorName: '蓝色',
    tile: ['#74C8FF', '#3EA4EC', '#1C74D8'], flat: '#2B8CE6', cursor: ['#2D74F7', '#1D63F0'],
    tagline: '一个 API 接入全部模型', sub: 'Claude、GPT、Gemini、DeepSeek 等主流模型 · 兼容 OpenAI 与 Anthropic 接口 · 按量计费',
    apply: [['页头标志', 'logo/svg/lockup-horizontal-color.svg（深色页头用 -reverse）'], ['浏览器图标', 'web/ 整个文件夹放到站点根目录，head-snippet.html 放进 <head>'], ['bob-api 仓库', 'dev/site-resources/ 覆盖 web/public/ 里的 logo.png、favicon.ico、og-image.jpg'], ['后台 Logo 地址', 'dev/site-resources/logo-1024.png 上传后填入「系统设置」'], ['分享图、公众号', 'social/og-image-1200x630.png、wechat-cover-900x383.png'], ['界面变量', 'dev/tokens/tokens.css（--bw-product 是天蓝）']],
    pack: ['站点替换包', 'dev/site-resources/', '与 bob-api 仓库 web/public 同名'],
    devHtml: pre('站点图标（bob-api 仓库）', `把 dev/site-resources/ 里的 logo.png、favicon.ico、
og-image.jpg 覆盖到 web/public/（文件名一致）。
后台「系统设置」里的 Logo 地址，
填 logo-1024.png 上传后的地址。`) + pre('页头标志', `浅色页头用 logo/svg/lockup-horizontal-color.svg，
深色页头用 lockup-horizontal-reverse.svg。`),
  },
  'bob-work': {
    slug: 'bob-work', name: 'Bob Work', short: 'Bob Work', file: 'Bob-Work', role: '桌面智能体', platform: 'electron', platformName: '桌面端（Electron）',
    url: 'https://github.com/d100000/BobWork', tone: 'Bob 蓝', cursorName: '青色',
    tile: ['#4FA0FF', '#1D63F0', '#0B34B4'], flat: '#1D63F0', cursor: CYAN,
    tagline: '登录即用的桌面智能体', sub: 'Bob API 官方桌面智能体 · 基于开源的 DeepSeek Harness 构建',
    apply: [['安装包图标', 'app-icon/macos/AppIcon.icns、app-icon/windows/app.ico'], ['harness 资源', 'dev/desktop-resources/ 覆盖 harness/apps/desktop/resources/'], ['菜单栏、托盘', 'tray/macos/trayTemplate*.png、tray/windows/tray.ico'], ['界面内标志', 'dev/react/BobMark.tsx（24px 及以下自动换小尺寸版）'], ['项目首页', 'web/ 整个文件夹 + head-snippet.html'], ['GitHub 预览图', 'social/github-social-1280x640.png']],
    pack: ['桌面端替换包', 'dev/desktop-resources/', '与 harness/apps/desktop/resources 同名'],
    devHtml: pre('桌面端图标', `把 dev/desktop-resources/ 里的文件覆盖到
harness/apps/desktop/resources/（文件名一致）。
macOS 打包用 app-icon/macos/AppIcon.icns，
Windows 用 app-icon/windows/app.ico。`) + pre('macOS 菜单栏（Electron）', `// 文件名以 Template 结尾，系统自动适配深浅色
const tray = new Tray(path.join(res, 'trayTemplate.png'))`),
  },
  'ai-helper': {
    slug: 'ai-helper', name: 'Bob AI Helper', short: 'AI Helper', file: 'Bob-AI-Helper', role: 'AI 编程客户端配置工具', platform: 'tauri', platformName: '桌面端（Tauri）',
    url: 'https://github.com/d100000/AI-Helper', tone: '午夜蓝', cursorName: '青色',
    tile: ['#2A4C92', '#14295E', '#0A1433'], flat: '#0B1F4D', cursor: CYAN,
    tagline: '一键配置 AI 编程客户端', sub: '为 Cursor、Claude Code、Codex 等设置 Bob API 的地址、Key 与模型 · 开源免费',
    apply: [['Tauri 图标', 'dev/tauri-icons/ 覆盖 src-tauri/icons/（32x32、128x128、icon.icns、icon.ico、Square*Logo…）'], ['界面与 README', 'dev/public/ 覆盖 public/（logo.png、brand-logo.png、favicon.ico）'], ['菜单栏', 'dev/tauri-icons/tray/macos/statusTemplate*.png，设 icon_as_template(true)'], ['界面内标志', 'dev/react/BobMark.tsx'], ['官网 helper.bob-api.com', 'web/ 整个文件夹 + head-snippet.html'], ['GitHub 预览图', 'social/github-social-1280x640.png']],
    pack: ['Tauri 替换包', 'dev/tauri-icons/、dev/public/', '与 src-tauri/icons、public 同名'],
    devHtml: pre('桌面端图标（Tauri）', `把 dev/tauri-icons/ 里的文件覆盖到 src-tauri/icons/，
把 dev/public/ 里的文件覆盖到 public/（文件名一致）。
tauri.conf.json 里的 bundle.icon 不用改。`) + pre('macOS 菜单栏', `托盘模板图在 dev/tauri-icons/tray/macos/，
代码里要设 icon_as_template(true)。`),
  },
}
export const P = PRODUCTS[process.env.BOB_PRODUCT ?? 'bob-work']
if (!P) throw new Error(`BOB_PRODUCT 只能是：${Object.keys(PRODUCTS).join('、')}`)
export const KIT_ROOT = path.join(ROOT, 'products', P.slug)

export const C = {
  blue: { 50: '#EEF4FF', 100: '#DCE7FF', 200: '#BCD2FF', 300: '#8DB4FF', 400: '#5A92FF', 500: '#3478F6', 600: '#1D63F0', 700: '#154FCC', 800: '#1340A3', 900: '#12357F', 950: '#0B1F4D' },
  cyan: { 100: '#D9F7FF', 300: '#8EEBFF', 400: '#63DDFF', 500: '#34C4FF', 600: '#0EA5E0', 700: '#0A7FB0' },
  neutral: { 0: '#FFFFFF', 50: '#F9FAFB', 100: '#EBEEF2', 200: '#E1E5EE', 300: '#CFD3D6', 400: '#ADB2B8', 500: '#979DA6', 600: '#81858C', 700: '#61666B', 800: '#353638', 900: '#1B1B1C', 950: '#151517', 1000: '#0F1115' },
  success: '#22C55E', warn: '#F59E0B', error: '#EC1313', errorDark: '#F25A5A', done: '#7C3AED', doneDark: '#A78BFA',
  ink: '#0F1115', black: '#000000', white: '#FFFFFF', page: '#0A0A0A',
  // 当前产品的图标底色和光标色
  tile: P.tile, flat: P.flat, cur: P.cursor,
}

/** 字标：Montserrat Medium 转曲后的产品名，字号 100 时的路径和范围（基线 y=0）。 */
export function wordmark(text = P.name) {
  const fontkit = dep('fontkit')
  const font = fontkit.create(fs.readFileSync(path.join(ROOT, 'shared/fonts/montserrat-medium.woff2')))
  const run = font.layout(text)
  const s = 100 / font.unitsPerEm
  let pen = 0, d = '', minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
  run.glyphs.forEach((g, i) => {
    const p = g.path.scale(s, -s).translate(pen * s, 0)
    d += p.toSVG()
    const b = p.bbox
    if (isFinite(b.minX)) { minX = Math.min(minX, b.minX); maxX = Math.max(maxX, b.maxX); minY = Math.min(minY, b.minY); maxY = Math.max(maxY, b.maxY) }
    // 词间空格比默认收紧 30 个单位，几个词读起来是一个名字。
    pen += run.positions[i].xAdvance + (g.codePoints[0] === 32 ? -30 : 0)
  })
  return { d, box: { x: minX, y: minY, w: maxX - minX, h: maxY - minY }, cap: font.capHeight * s }
}

/** 对比度（WCAG 2）。 */
export function contrast(a, b) {
  const L = hex => {
    const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
  }
  const [x, y] = [L(a), L(b)].sort((p, q) => q - p)
  return +((x + 0.05) / (y + 0.05)).toFixed(2)
}
