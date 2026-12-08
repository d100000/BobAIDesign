// 生成《Bob-品牌家族视觉设计.pptx》：家族规则、三个产品、物料与交付，共 36 页。
// 先生成全部物料（npm run build），再运行本脚本。文字是可编辑的，图片取自仓库里的物料。
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, C, PRODUCTS, dep, contrast } from './brand.mjs'
import { TYPE } from './tokens.mjs'
import { pngSize, walk } from './files.mjs'

const Pptx = dep('pptxgenjs')
const JSZip = dep('jszip')
const sharp = dep('sharp')
const pres = new (Pptx.default ?? Pptx)()
const LIST = Object.values(PRODUCTS)
const OUT = path.join(ROOT, 'Bob-品牌家族视觉设计.pptx')
const TMP = path.join(ROOT, '.render/deck')
fs.mkdirSync(TMP, { recursive: true })
const hex = c => c.replace('#', '')
const THEME = { name: 'Bob 品牌家族', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: hex(C.ink), lt1: 'FFFFFF', dk2: '61666B', lt2: 'F5F6F8', accent1: hex(C.blue[600]), accent2: hex(C.cyan[500]), accent3: '3EA4EC', accent4: '14295E', accent5: hex(C.page), accent6: 'E1E5EE', hlink: hex(C.blue[600]), folHlink: hex(C.blue[800]) } }
const S = pres.SchemeColor
const INK = S.text1, MUTED = S.text2, WHITE = S.background1, SOFT = S.background2, BLUE = S.accent1
const LINE = THEME.colors.accent6
const W = 13.333, H = 7.5, M = 0.6

// ---------- 背景图：pptxgenjs 不支持渐变填充，所以先画成图片 ----------
async function bg(name, svgBody) {
  const f = path.join(TMP, `${name}.png`)
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">${svgBody}</svg>`)).png().toFile(f)
  return f
}
const glow = `<defs><radialGradient id="g" cx="74%" cy="42%" r="60%"><stop stop-color="#356BBE" stop-opacity=".6"/><stop offset=".45" stop-color="#204A7E" stop-opacity=".28"/><stop offset="1" stop-color="#0A0A0A" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="${C.page}"/><rect width="1920" height="1080" fill="url(#g)"/>`
const BG_DARK = await bg('dark', glow)
const BG = {}, SW = {}, SWS = {}
for (const p of LIST) {
  const stops = `<stop stop-color="${p.tile[0]}"/><stop offset=".5" stop-color="${p.tile[1]}"/><stop offset="1" stop-color="${p.tile[2]}"/>`
  BG[p.slug] = await bg(p.slug, `<defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs><rect width="1920" height="1080" fill="url(#t)"/>`)
  SW[p.slug] = path.join(TMP, `sw-${p.slug}.png`)
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="120"><defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs><rect width="480" height="120" rx="24" fill="url(#t)"/></svg>`)).png().toFile(SW[p.slug])
  SWS[p.slug] = path.join(TMP, `sws-${p.slug}.png`)
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="240"><defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs><rect width="500" height="240" rx="50" fill="url(#t)"/></svg>`)).png().toFile(SWS[p.slug])
}
// 从规范页面里裁出结构图和错误用法
const crop = async (name, rel, region) => { const f = path.join(TMP, `${name}.png`); await sharp(path.join(ROOT, rel)).extract(region).png().toFile(f); return f }
const CONS = await crop('cons', 'products/bob-work/guidelines/pages/page-04.png', { left: 96, top: 100, width: 664, height: 664 })
const CONS_LINE = await crop('cons-line', 'products/bob-work/guidelines/pages/page-05.png', { left: 96, top: 100, width: 664, height: 664 })
const MISUSE = await crop('misuse', 'products/bob-work/guidelines/pages/page-11.png', { left: 90, top: 255, width: 1420, height: 555 })

// ---------- 版式 ----------
pres.layout = 'LAYOUT_WIDE'
pres.title = 'Bob 品牌家族视觉设计'
pres.author = 'Bob API'
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace }
const footer = color => [{ text: { text: 'Bob 品牌家族视觉设计 v2.0', options: { x: M, y: 6.98, w: 6, h: 0.3, fontSize: 10, color, margin: 0 } } }]
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' }, objects: [...footer('979DA6'),
  { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.78, w: W - 2 * M, h: 0.8, fontSize: 32, bold: true, color: INK, align: 'left', valign: 'middle', margin: 0 }, text: '' } }],
  slideNumber: { x: W - M - 0.8, y: 6.98, w: 0.8, h: 0.3, fontSize: 10, color: '979DA6', align: 'right' } })
pres.defineSlideMaster({ title: 'DARK', background: { path: BG_DARK }, objects: footer('81858C') })
pres.defineSlideMaster({ title: 'DIVIDER', background: { color: hex(C.blue[600]) }, objects: footer('FFFFFF'), slideNumber: { x: W - M - 0.8, y: 6.98, w: 0.8, h: 0.3, fontSize: 10, color: 'FFFFFF', align: 'right' } })

// ---------- 小工具 ----------
const abs = rel => path.isAbsolute(rel) ? rel : path.join(ROOT, rel)
/** 图片等比放进 (x, y, w, h) 的框里并居中。 */
function pic(s, rel, x, y, w, h) {
  const d = pngSize(abs(rel)), k = Math.min(w / d.w, h / d.h), pw = d.w * k, ph = d.h * k
  s.addImage({ path: abs(rel), x: x + (w - pw) / 2, y: y + (h - ph) / 2, w: pw, h: ph, altText: path.basename(rel), objectName: path.basename(rel) })
}
const box = (s, x, y, w, h, color, o = {}) => s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill: { color }, rectRadius: o.r ?? 0.14, objectName: o.name ?? '卡片', ...(o.line ? { line: { color: o.line, width: 0.75, ...(o.dash ? { dashType: 'dash' } : {}) } } : {}) })
const txt = (s, text, x, y, w, h, o = {}) => s.addText(text, { x, y, w, h, margin: 0, isTextBox: true, fontSize: 14, color: INK, valign: 'top', ...o })
const bullets = (items, o = {}) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 8, ...o } }))
let section = ''
const startSection = title => { section = title; pres.addSection({ title }) }
function content(kicker, title) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: section })
  txt(s, kicker, M, 0.5, 8, 0.28, { fontSize: 11, bold: true, color: BLUE, charSpacing: 2, objectName: '栏目' })
  s.addText(title, { placeholder: 'title' })
  return s
}
const K = (p, rel) => `products/${p.slug}/01-standard/${rel}`
const K2 = (p, rel) => `products/${p.slug}/02-simplified/${rel}`
const tableOpts = (x, y, w, colW) => ({ x, y, w, colW, fontSize: 13, color: hex(C.ink), valign: 'middle', margin: [6, 8, 6, 8], border: { type: 'solid', pt: 0.75, color: LINE } })
const th = t => ({ text: t, options: { bold: true, color: '61666B', fill: { color: 'F5F6F8' }, fontSize: 12 } })

// ---------- 1. 开场 ----------
startSection('开场')
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: section })
  LIST.forEach((p, i) => pic(s, K(p, 'app-icon/macos/app-icon-macos-1024.png'), 6.3 + i * 2.2, 1.0, 2.4, 2.4))
  txt(s, 'Bob 品牌家族视觉设计', M, 4.0, 10, 0.9, { fontSize: 44, bold: true, color: WHITE, valign: 'middle' })
  txt(s, '一个标志，三个产品：Bob API、Bob Work、Bob AI Helper', M, 5.0, 11, 0.5, { fontSize: 20, color: 'CFD3D6' })
  txt(s, 'v2.0 · 2026 年 12 月', M, 5.7, 6, 0.4, { fontSize: 14, color: '979DA6' })
}
{
  const s = content('目录', '这份文档讲什么')
  const rows = [['家族规则', '一个标志怎么用在三个产品上：底色、组合、颜色、字体、错误用法'], ['Bob API', '网站 bob-api.com 的标志、图标、分享图和落地清单'], ['Bob Work', '桌面智能体（Electron）的标志、图标、分享图和落地清单'], ['Bob AI Helper', '配置工具（Tauri）的标志、图标、分享图和落地清单'], ['物料与交付', '文件在哪、怎么命名、研发怎么接入、AI 怎么用']]
  rows.forEach(([t, d], i) => {
    const y = 1.95 + i * 0.95
    s.addShape(pres.ShapeType.ellipse, { x: M, y, w: 0.62, h: 0.62, fill: { color: BLUE }, objectName: '序号底' })
    txt(s, String(i + 1).padStart(2, '0'), M, y, 0.62, 0.62, { fontSize: 16, bold: true, color: WHITE, align: 'center', valign: 'middle' })
    txt(s, t, M + 0.9, y - 0.02, 3, 0.36, { fontSize: 20, bold: true })
    txt(s, d, M + 0.9, y + 0.36, 6.4, 0.3, { color: MUTED })
  })
  pic(s, 'family/lineup/lineup-lockups-light-1600x900.png', 8.3, 1.9, 4.4, 4.6)
}

// ---------- 2. 家族规则 ----------
startSection('家族规则')
{
  const s = content('品牌架构', '一个标志，三个产品')
  LIST.forEach((p, i) => {
    const x = M + i * 4.11
    box(s, x, 1.85, 3.9, 2.95, SOFT)
    pic(s, K(p, 'app-icon/png/app-icon-256.png'), x + 0.3, 2.1, 0.95, 0.95)
    txt(s, p.name, x + 0.3, 3.2, 3.3, 0.4, { fontSize: 22, bold: true })
    txt(s, `${p.role}\n${p.platformName}`, x + 0.3, 3.65, 3.3, 0.6, { color: MUTED })
    s.addImage({ path: SW[p.slug], x: x + 0.3, y: 4.35, w: 0.9, h: 0.225, altText: `${p.tone}底色` })
    txt(s, `底色：${p.tone}`, x + 1.35, 4.33, 2.2, 0.28, { fontSize: 12, color: MUTED })
  })
  const rules = [['三个产品相同', '标志的形状和网格、字标字体、组合比例、黑白单色版、中性灰和状态色、两套方案'], ['三个产品不同', '产品名、图标底色（同一个蓝色的浅、中、深三档）、瓷砖里的光标颜色、各自平台的文件格式']]
  rules.forEach(([t, d], i) => { const x = M + i * 6.17; box(s, x, 5.0, 5.97, 1.5, 'FFFFFF', { line: LINE }); txt(s, t, x + 0.3, 5.2, 5.37, 0.35, { fontSize: 18, bold: true }); txt(s, d, x + 0.3, 5.62, 5.37, 0.7, { color: MUTED }) })
}
{
  const s = content('标志理念', 'B 里藏着一行命令')
  box(s, M, 1.85, 4.6, 4.8, SOFT)
  pic(s, 'family/mark/png/mark-color-1024.png', M + 0.9, 2.35, 2.8, 3.8)
  const rows = [['B · Bob', 'Bob API 的 B，也是每个产品名的第一个词。'], ['「>」提示符', '上面的空心是命令行提示符：你交代的事。'], ['「_」光标', '下面的空心是光标：Bob 正在动手。连起来就是终端里那行「>_」。']]
  rows.forEach(([t, d], i) => { txt(s, t, 5.9, 2.1 + i * 1.5, 6.8, 0.45, { fontSize: 24, bold: true }); txt(s, d, 5.9, 2.62 + i * 1.5, 6.8, 0.7, { fontSize: 16, color: MUTED }) })
}
{
  const s = content('标志结构', '同一套网格，实心和线条两种画法')
  pic(s, CONS, M, 1.85, 4.2, 4.2); pic(s, CONS_LINE, 5.0, 1.85, 4.2, 4.2)
  txt(s, '实心（标准版）', M, 6.15, 4.2, 0.3, { bold: true, align: 'center' }); txt(s, '线条（简化版）', 5.0, 6.15, 4.2, 0.3, { bold: true, align: 'center' })
  txt(s, bullets(['24 × 24 网格，标志占 14.5 × 18', '上碗半径 4.5，下碗半径 5', '竖笔 3.5，上横 2.6，下横 3.4', '光标 7.6 × 2.6，圆角 0.7', '线条版线宽 1.75，圆头圆角', '24px 及以下换 16 格小尺寸版']), 9.6, 2.0, 3.13, 4.0, { color: MUTED })
}
{
  const s = content('共用标志', '标志本身不随产品变色')
  const cells = [['color', 'FFFFFF', '彩色', '浅色底首选'], ['reverse', hex(C.page), '反白', '深色底、照片上'], ['black', 'FFFFFF', '纯黑', '单色印刷、雕刻'], ['white', '000000', '纯白', '深色照片、烫印']]
  cells.forEach(([v, bgc, t, d], i) => {
    const x = M + i * 3.07
    box(s, x, 1.85, 2.87, 3.3, bgc, { line: LINE })
    pic(s, `family/mark/png/mark-${v}-256.png`, x + 0.35, 2.55, 0.95, 1.9); pic(s, `family/mark/png/mark-line-${v}-256.png`, x + 1.55, 2.55, 0.95, 1.9)
    txt(s, t, x, 5.3, 2.87, 0.35, { fontSize: 18, bold: true }); txt(s, d, x, 5.68, 2.87, 0.3, { color: MUTED })
  })
  txt(s, '不带底色的标志只有这四种颜色，三个产品完全一样。产品之间的区别只出现在图标底色和产品名上。文件在 family/mark/。', M, 6.2, 12.1, 0.6, { color: MUTED })
}
{
  const s = content('两套方案', '标准版和简化版')
  const kits = [['标准版 01-standard', K, '渐变瓷砖、实心标志、带柔和阴影', ['安装包图标（macOS、Windows、Linux）', '官网、下载页、应用商店', '发布物料、分享图、社交头像']], ['简化版 02-simplified', K2, '纯色瓷砖、线条标志，没有渐变和投影', ['产品界面内（侧边栏、空状态、加载）', '文档、帮助中心、合作方联合标识', '单色印刷、烫印、刺绣、很小的尺寸']]]
  kits.forEach(([t, fn, d, list], i) => {
    const x = M + i * 6.17
    box(s, x, 1.85, 5.97, 3.9, SOFT)
    LIST.forEach((p, j) => pic(s, fn(p, 'app-icon/png/app-icon-256.png'), x + 0.35 + j * 1.05, 2.15, 0.9, 0.9))
    txt(s, t, x + 0.35, 3.3, 5.2, 0.4, { fontSize: 20, bold: true }); txt(s, d, x + 0.35, 3.75, 5.2, 0.3, { color: MUTED })
    txt(s, bullets(list), x + 0.35, 4.25, 5.2, 1.7, {})
  })
  txt(s, '同一个画面只用一套。拿不准时用标准版。', M, 6.0, 12.1, 0.3, { bold: true })
}
{
  const s = content('产品底色', '同一个蓝，三档深浅')
  txt(s, '两个桌面应用会并排出现在程序坞和任务栏里，图标完全一样就分不清。所以每个产品的图标底色取同一个蓝色的一档。', M, 1.75, 12.1, 0.6, { color: MUTED })
  const PAD = ' '.repeat(12) // 给单元格里的色块留位置
  const rows = [[th('产品'), th('底色'), th('标准版渐变（135°）'), th('简化版纯色'), th('光标'), th('白色标志对比度')], ...LIST.map(p => [{ text: p.name, options: { bold: true } }, p.tone, `${PAD}${p.tile.join(' → ')}`, `${PAD}${p.flat}`, `${PAD}${p.cursor[1]}`, String(contrast('#FFFFFF', p.flat))])]
  s.addTable(rows, { ...tableOpts(M, 2.55, 12.13, [1.9, 1.1, 4.0, 1.9, 1.8, 1.43]), rowH: 0.52 })
  LIST.forEach((p, i) => {
    const y = 3.07 + i * 0.52 + 0.14
    s.addImage({ path: SWS[p.slug], x: M + 3.1, y, w: 0.5, h: 0.24, altText: `${p.tone}渐变` })
    box(s, M + 7.1, y, 0.5, 0.24, hex(p.flat), { r: 0.05, name: '纯色' }); box(s, M + 9.0, y, 0.5, 0.24, hex(p.cursor[1]), { r: 0.05, name: '光标色' })
  })
  txt(s, bullets(['Bob API 的天蓝取自官网现在的主色 #3EA4EC，官网不需要改主题色。', 'Bob Work 的 Bob 蓝 #1D63F0 也是整个家族的品牌主色，链接、按钮、焦点都用它。', '以后有新产品，从 Bob 蓝色阶里取一档没用过的，白色标志在上面的对比度不低于 3。']), M, 4.95, 12.1, 1.7, {})
}
{
  const s = content('产品组合标志', '产品名怎么和标志放在一起')
  LIST.forEach((p, i) => {
    const x = M + i * 4.11
    box(s, x, 1.85, 3.9, 1.3, 'FFFFFF', { line: LINE }); pic(s, K(p, 'logo/png/lockup-horizontal-color-256.png'), x + 0.5, 2.2, 2.9, 0.6)
    box(s, x, 3.3, 3.9, 1.3, SOFT); pic(s, K(p, 'logo/png/lockup-horizontal-tile-color-256.png'), x + 0.5, 3.6, 2.9, 0.7)
    box(s, x, 4.75, 3.9, 1.3, hex(C.page)); pic(s, K(p, 'logo/png/lockup-horizontal-reverse-256.png'), x + 0.5, 5.1, 2.9, 0.6)
  })
  txt(s, '三个产品的组合比例相同：横版里标志高 1.5C、间距 0.6C；带图标的横版里图标高 2.1C、间距 0.5C（C 是字标的大写高度）。组合里用产品全名。', M, 6.2, 12.1, 0.6, { color: MUTED })
}
{
  const s = content('应用图标', '并排时一眼分得清')
  box(s, M, 1.85, 5.97, 2.6, SOFT); pic(s, 'family/lineup/lineup-app-icons-light-2400x900.png', M + 0.15, 1.95, 5.67, 2.4)
  box(s, M + 6.17, 1.85, 5.97, 2.6, hex(C.page)); pic(s, 'family/lineup/lineup-app-icons-dark-2400x900.png', M + 6.32, 1.95, 5.67, 2.4)
  LIST.forEach((p, i) => {
    const x = M + i * 4.11
    pic(s, K2(p, 'app-icon/png/app-icon-256.png'), x, 4.8, 1.0, 1.0); pic(s, K(p, 'app-icon/png/app-icon-64.png'), x + 1.2, 5.13, 0.67, 0.67); pic(s, K(p, 'app-icon/png/app-icon-32.png'), x + 2.05, 5.47, 0.33, 0.33); pic(s, K(p, 'app-icon/png/app-icon-16.png'), x + 2.55, 5.63, 0.17, 0.17)
    txt(s, p.name, x, 5.95, 3.6, 0.3, { fontSize: 12, color: MUTED })
  })
  txt(s, '上排是标准版。下排从左到右：简化版、64px、32px、16px。32px 及以下自动换成 16 格小尺寸版。', M, 6.4, 12.1, 0.3, { color: MUTED })
}
{
  const s = content('色彩', '以黑白灰为主，蓝色只用在关键处')
  const big = [['Bob 蓝 600', C.blue[600], 'FFFFFF'], ['光标青 500', C.cyan[500], hex(C.ink)], ['墨色', C.ink, 'FFFFFF'], ['深色底', C.page, 'FFFFFF'], ['白', '#FFFFFF', hex(C.ink)]]
  big.forEach(([t, c, fg], i) => { const x = M + i * 2.45; box(s, x, 1.85, 2.3, 1.2, hex(c), { r: 0.1, line: c === '#FFFFFF' ? LINE : undefined }); txt(s, `${t}\n${c.toUpperCase()}`, x + 0.15, 2.3, 2.0, 0.65, { fontSize: 12, bold: true, color: fg }) })
  const scale = (label, obj, y) => { txt(s, label, M, y, 1.4, 0.4, { fontSize: 12, bold: true, valign: 'middle' }); const e = Object.entries(obj), w = 10.6 / e.length; e.forEach(([k, v], i) => { s.addShape(pres.ShapeType.rect, { x: M + 1.5 + i * w, y, w, h: 0.4, fill: { color: hex(v) }, objectName: `${label} ${k}` }); txt(s, `${k}\n${v}`, M + 1.5 + i * w, y + 0.44, w, 0.34, { fontSize: 8, color: MUTED }) }) }
  scale('Bob 蓝', C.blue, 3.35); scale('光标青', C.cyan, 4.25); scale('中性灰', C.neutral, 5.15)
  txt(s, 'Bob 蓝用在品牌、链接、焦点和主要按钮上。光标青只出现在标志的光标里和深色底上的少量强调，在白底上对比度只有 2 左右，不能做文字。', M, 6.15, 12.1, 0.6, { color: MUTED })
}
{
  const s = content('字体', '品牌字体只用于英文和数字标题')
  const cards = [['Montserrat', '品牌字体。字标是 Montserrat Medium 转曲后的图形，不要用字体重新打产品名。300 / 400 / 500 三个字重，SIL OFL 授权。'], ['系统界面字体', '中文和界面文字跟随系统：苹方（macOS）、微软雅黑（Windows）、Segoe UI。不额外打包中文字体。'], ['等宽字体', '命令、代码和日志：SF Mono、JetBrains Mono、Consolas。']]
  cards.forEach(([t, d], i) => { const x = M + i * 4.11; box(s, x, 1.85, 3.9, 1.8, SOFT); txt(s, t, x + 0.3, 2.05, 3.3, 0.4, { fontSize: 20, bold: true }); txt(s, d, x + 0.3, 2.5, 3.3, 1.05, { fontSize: 12, color: MUTED }) })
  pic(s, K(LIST[1], 'logo/png/wordmark-ink-96.png'), M + 2.2, 2.08, 1.5, 0.3)
  s.addTable([[th('样式'), th('字体'), th('字号 / 行高'), th('字重'), th('用途')], ...TYPE.slice(0, 6).map(t => [t.name, { brand: 'Montserrat', ui: '系统', mono: '等宽' }[t.family], `${t.size} / ${t.line}`, String(t.weight), t.use])], { ...tableOpts(M, 3.95, 12.13, [2.2, 2.0, 2.2, 1.4, 4.33]), fontSize: 12, margin: [3, 8, 3, 8], rowH: 0.38 })
}
{
  const s = content('安全区与最小尺寸', '给标志留出空白')
  box(s, M, 1.85, 5.6, 3.5, 'FFFFFF', { line: hex(C.blue[500]), dash: true, r: 0.02, name: '安全区' })
  pic(s, K(LIST[1], 'logo/png/lockup-horizontal-color-256.png'), M + 0.9, 3.0, 3.8, 1.2)
  txt(s, 'C', M + 0.1, 1.95, 0.7, 0.3, { fontSize: 12, bold: true, color: BLUE }); txt(s, '四周至少留一个 C（字标大写字母的高度）。单独用标志时，空白至少是标志高度的四分之一。', M, 5.55, 5.6, 0.9, { color: MUTED })
  s.addTable([[th('形式'), th('屏幕最小'), th('印刷最小'), th('更小时')], ['横版组合', '宽 96px', '宽 24mm', '改用标志'], ['竖版组合', '高 64px', '高 18mm', '改用横版或标志'], ['标志', '16px', '5mm', '24px 及以下用小尺寸版'], ['应用图标', '16px', '8mm', '32px 及以下用小尺寸版']], { ...tableOpts(6.6, 1.85, 6.13, [1.4, 1.3, 1.3, 2.13]), rowH: 0.7 })
}
{
  const s = content('错误用法', '不要这样用')
  pic(s, MISUSE, M, 1.8, 12.13, 4.3)
  txt(s, '标志只能等比缩放，只用规定的四种颜色，只放在干净、对比足够的底色上。不要把一个产品的底色用到另一个产品上，也不要混用两套方案。', M, 6.25, 12.1, 0.6, { color: MUTED })
}
{
  const s = content('一起出现时', '三个产品一起出现')
  box(s, M, 1.85, 5.2, 4.5, 'FFFFFF', { line: LINE }); pic(s, 'family/lineup/lineup-lockups-light-1600x900.png', M + 0.2, 2.0, 4.8, 4.2)
  const rules = [['顺序', '固定为 Bob API、Bob Work、Bob AI Helper：平台在前，产品在后。'], ['大小', '三个图标一样大，组合标志按字标大写高度对齐。'], ['间距', '图标之间至少留半个图标宽，组合标志之间至少留一个 C。'], ['背书', '需要说明归属时，在关于页或页脚写一行「Bob API 出品」，不要拼进标志里。'], ['家族整体', '不特指某个产品时，用 Bob 蓝的标志，不加产品名。']]
  rules.forEach(([t, d], i) => { txt(s, t, 6.2, 1.9 + i * 0.9, 1.3, 0.35, { fontSize: 16, bold: true }); txt(s, d, 7.5, 1.92 + i * 0.9, 5.2, 0.75, { color: MUTED }) })
}

// ---------- 3. 三个产品 ----------
for (const p of LIST) {
  startSection(p.name)
  {
    const s = pres.addSlide({ masterName: 'DIVIDER', sectionTitle: section })
    s.background = { path: BG[p.slug] }
    pic(s, K(p, 'app-icon/macos/app-icon-macos-1024.png'), 8.2, 1.3, 4.6, 4.6)
    txt(s, p.name, M, 2.5, 7.4, 1.0, { fontSize: 54, bold: true, color: WHITE, valign: 'middle' })
    txt(s, `${p.role} · ${p.platformName}`, M, 3.65, 7.4, 0.5, { fontSize: 22, color: WHITE })
    txt(s, `${p.tagline}\n${p.url.replace('https://', '')}　·　图标底色：${p.tone}`, M, 4.35, 7.4, 0.9, { fontSize: 16, color: WHITE })
  }
  {
    const s = content(p.name, '标志与组合')
    const cells = [['lockup-horizontal-color-256', 'FFFFFF', '横版', K], ['lockup-horizontal-reverse-256', hex(C.page), '横版 · 反白', K], ['lockup-horizontal-tile-color-256', 'F5F6F8', '横版 · 带图标', K], ['lockup-stacked-color-512', 'F5F6F8', '竖版', K], ['lockup-horizontal-color-256', 'FFFFFF', '简化版 · 横版', K2], ['lockup-horizontal-tile-reverse-256', hex(C.page), '简化版 · 带图标 · 反白', K2]]
    cells.forEach(([f, bgc, t, fn], i) => {
      const x = M + (i % 3) * 4.11, y = 1.85 + Math.floor(i / 3) * 2.35
      box(s, x, y, 3.9, 1.8, bgc, { line: bgc === 'FFFFFF' ? LINE : undefined }); pic(s, fn(p, `logo/png/${f}.png`), x + 0.45, y + 0.35, 3.0, 1.1)
      txt(s, t, x, y + 1.88, 3.9, 0.3, { fontSize: 12, color: MUTED })
    })
    txt(s, `每种组合都有彩色、反白、纯黑、纯白四版。文件在 products/${p.slug}/<方案>/logo/，有 SVG、PNG 和矢量 PDF。`, M, 6.5, 12.1, 0.3, { fontSize: 12, color: MUTED })
  }
  {
    const s = content(p.name, '应用图标与托盘图标')
    const icons = [[K(p, 'app-icon/macos/app-icon-macos-1024.png'), 2.5, 'macOS'], [K(p, 'app-icon/windows/app-icon-windows-1024.png'), 2.1, 'Windows'], [K(p, 'app-icon/png/app-icon-512.png'), 1.6, '通用 / Linux'], [K2(p, 'app-icon/png/app-icon-512.png'), 1.6, '简化版'], [K(p, 'app-icon/png/app-icon-black-256.png'), 1.0, '黑'], [K(p, 'app-icon/png/app-icon-white-256.png'), 1.0, '白']]
    let x = M
    box(s, M, 1.85, 12.13, 3.1, SOFT)
    x = M + 0.2
    icons.forEach(([f, size, t]) => { pic(s, f, x, 4.35 - size, size, size); txt(s, t, x, 4.45, size, 0.3, { fontSize: 12, color: MUTED, align: 'center' }); x += size + 0.3 })
    s.addTable([[th('平台'), th(`文件（相对 products/${p.slug}/01-standard/）`), th('尺寸')], ['macOS', 'app-icon/macos/AppIcon.icns、AppIcon.iconset/', '16–1024（含 @2x）'], ['Windows', 'app-icon/windows/app.ico', '16、24、32、48、64、128、256'], ['菜单栏 / 托盘', 'tray/macos/trayTemplate*.png、tray/windows/tray.ico', '16、32、48 / 16–64']], { ...tableOpts(M, 5.1, 12.13, [2.0, 6.7, 3.43]), fontSize: 12, margin: [3, 8, 3, 8], rowH: 0.38 })
  }
  {
    const s = content(p.name, '站点图标与分享图')
    pic(s, K(p, 'social/og-image-1200x630.png'), M, 1.85, 4.7, 2.47); pic(s, K2(p, 'social/og-image-1200x630.png'), M + 4.9, 1.85, 4.7, 2.47)
    txt(s, '分享图 1200×630 · 标准版', M, 4.4, 4.7, 0.3, { fontSize: 12, color: MUTED }); txt(s, '分享图 1200×630 · 简化版', M + 4.9, 4.4, 4.7, 0.3, { fontSize: 12, color: MUTED })
    pic(s, K(p, 'social/x-header-1500x500.png'), M, 5.0, 4.2, 1.4); txt(s, 'X 头图 1500×500', M, 6.45, 4.2, 0.3, { fontSize: 12, color: MUTED })
    const fav = [[K(p, 'web/apple-touch-icon.png'), 1.1, 'iOS 主屏'], [K(p, 'web/android-chrome-192x192.png'), 1.1, 'Android'], [K(p, 'social/avatar-circle-400.png'), 1.1, '头像'], [K(p, 'web/favicon-96x96.png'), 0.6, '96'], [K(p, 'web/favicon-32x32.png'), 0.33, '32'], [K(p, 'web/favicon-16x16.png'), 0.17, '16']]
    let x = 5.2
    fav.forEach(([f, size, t]) => { pic(s, f, x, 6.3 - size, size, size); txt(s, t, x - 0.2, 6.45, size + 0.4, 0.3, { fontSize: 12, color: MUTED, align: 'center' }); x += size + 0.45 })
    txt(s, bullets(['web/ 整个文件夹放到站点根目录', 'head-snippet.html 放进 <head>', '另有 GitHub 预览图、公众号封面、主视觉']), 10.45, 1.9, 2.28, 2.5, { fontSize: 12, color: MUTED })
  }
  {
    const s = content(p.name, '落地清单')
    pic(s, K(p, 'app-icon/png/app-icon-256.png'), M, 1.85, 1.2, 1.2)
    txt(s, `${p.platformName}\n物料在 products/${p.slug}/`, M + 1.45, 2.05, 5, 0.8, { fontSize: 16 })
    txt(s, `${p.pack[0]}：${p.pack[1]}（${p.pack[2]}），拷过去就能覆盖。`, M + 6.5, 2.05, 5.6, 0.8, { color: MUTED })
    s.addTable([[th('用在哪'), th(`用哪个文件（相对 products/${p.slug}/01-standard/）`)], ...p.apply], { ...tableOpts(M, 3.3, 12.13, [2.8, 9.33]), rowH: 0.47 })
  }
}

// ---------- 4. 物料与交付 ----------
startSection('物料与交付')
const total = LIST.reduce((a, p) => a + walk(path.join(ROOT, 'products', p.slug)).length, 0) + walk(path.join(ROOT, 'family')).length
{
  const s = content('物料目录', `全部 ${total} 个文件放在哪`)
  s.addTable([[th('文件夹'), th('内容'), th('用在')], ['logo/', '标志、小尺寸版、字标、横版和竖版组合；SVG、PNG、矢量 PDF', '页头、文档、PPT、印刷'], ['app-icon/', 'AppIcon.icns、app.ico、16–1024 的 PNG、黑白版、SVG 母版', '安装包、程序坞、任务栏'], ['tray/', 'macOS 菜单栏模板图、Windows 托盘图标', '菜单栏、托盘'], ['web/', 'favicon、apple-touch-icon、Android 图标、manifest、head 片段', '网站'], ['social/', '分享图、GitHub 预览图、X 头图、公众号封面、主视觉、头像', '链接预览、社交媒体'], ['hires/', '4096px 的图标、标志和组合，3840×2160 的主视觉', '印刷、大屏'], ['thumbs/', '64、128、256 的图标和带底色的小预览', '列表、文档插图'], ['dev/', '设计变量、Tailwind 预设、React 组件、平台替换包', '写代码、换图标']], { ...tableOpts(M, 1.85, 12.13, [1.7, 7.2, 3.23]), rowH: 0.46 })
  txt(s, '每个产品两套方案，文件夹结构和文件名完全相同。家族共用的在 family/。逐项预览见《物料说明.html》。', M, 6.2, 12.1, 0.5, { color: MUTED })
}
{
  const s = content('文件命名', '定三件事，路径就确定了')
  box(s, M, 1.85, 12.13, 0.95, hex(C.ink)); txt(s, 'products/<产品>/<方案>/<类别>/<文件>', M + 0.4, 1.85, 11.3, 0.95, { fontSize: 24, bold: true, color: WHITE, valign: 'middle', fontFace: 'Courier New' })
  const cards = [['1. 产品', 'bob-api、bob-work、ai-helper', '给哪个产品用就选哪个。只代表整个家族时用 family/mark/。'], ['2. 方案', '01-standard、02-simplified', '标准版用在图标、官网、分享图；简化版用在界面内、文档、单色印刷。'], ['3. 颜色版本', 'color、reverse、black、white', '浅色底用 color，深色底用 reverse，只能用一种颜色时用 black 或 white。']]
  cards.forEach(([t, c, d], i) => { const x = M + i * 4.11; box(s, x, 3.05, 3.9, 2.2, SOFT); txt(s, t, x + 0.3, 3.25, 3.3, 0.4, { fontSize: 20, bold: true }); txt(s, c, x + 0.3, 3.72, 3.3, 0.3, { fontSize: 12, color: BLUE, fontFace: 'Courier New' }); txt(s, d, x + 0.3, 4.1, 3.3, 1.0, { color: MUTED }) })
  txt(s, [{ text: '例子  ', options: { bold: true } }, { text: 'products/ai-helper/01-standard/logo/svg/lockup-horizontal-reverse.svg', options: { fontFace: 'Courier New' } }, { text: '  是 AI Helper 标准版、深色底用的横版组合。' }], M, 5.55, 12.1, 0.6, {})
}
{
  const s = content('研发接入', '变量、组件和替换包')
  const cards = [['设计变量', 'dev/tokens/tokens.css', ['--bw-brand 是 Bob 蓝', '--bw-product 是本产品底色', '自带深色模式', '另有 tokens.json 和 Tailwind 预设']], ['React 标志组件', 'dev/react/BobMark.tsx', ['<BobMark size={20} />', '24px 及以下自动换小尺寸版', '颜色跟随文字颜色', '标准版可以单独给光标上色']], ['平台替换包', 'dev/ 里的同名文件', LIST.map(p => `${p.short}：${p.pack[1]}`).concat('文件名和产品仓库一致')]]
  cards.forEach(([t, c, list], i) => { const x = M + i * 4.11; box(s, x, 1.85, 3.9, 4.3, SOFT); txt(s, t, x + 0.3, 2.1, 3.3, 0.4, { fontSize: 20, bold: true }); txt(s, c, x + 0.3, 2.58, 3.3, 0.3, { fontSize: 12, color: BLUE, fontFace: 'Courier New' }); txt(s, bullets(list), x + 0.3, 3.1, 3.3, 2.9, {}) })
  txt(s, '所有文件由 shared/source/ 里的脚本生成。要改颜色、形状或产品名，改脚本后运行 npm run build，不要手改生成的文件。', M, 6.3, 12.1, 0.5, { color: MUTED })
}
{
  const s = content('给 AI 用的技能', 'AI 按四步取文件')
  const steps = [['找到物料', '本机克隆的仓库，或者 GitHub 上的 d100000/BobAIDesign'], ['定产品、方案、颜色', '从当前项目判断是哪个产品，拿不准就问'], ['取文件', '按「需求 → 文件」对照表，不自己画标志、不用字体打产品名'], ['交付前检查', '底色对得上、小尺寸用了小尺寸版、说明用了哪些文件']]
  steps.forEach(([t, d], i) => {
    const x = M + i * 3.07
    box(s, x, 1.85, 2.87, 2.5, SOFT)
    s.addShape(pres.ShapeType.ellipse, { x: x + 0.3, y: 2.1, w: 0.55, h: 0.55, fill: { color: BLUE }, objectName: '步骤底' }); txt(s, String(i + 1), x + 0.3, 2.1, 0.55, 0.55, { fontSize: 16, bold: true, color: WHITE, align: 'center', valign: 'middle' })
    txt(s, t, x + 0.3, 2.85, 2.3, 0.4, { fontSize: 18, bold: true }); txt(s, d, x + 0.3, 3.3, 2.3, 1.1, { fontSize: 12, color: MUTED })
  })
  txt(s, bullets(['技能在 skills/bob-brand/：SKILL.md 加三份参考（文件索引、颜色字体、各平台用法）。', 'Claude Code：在物料仓库里自动加载；别的项目把文件夹拷到 .claude/skills/。', '其他 AI 工具：让它先读 skills/bob-brand/SKILL.md，仓库根目录的 AGENTS.md 已经写了这一条。']), M, 4.7, 12.1, 1.7, {})
}
{
  const s = content('现状', '还没做的事')
  const cols = [['现状', ['这套方案还没有经过设计师审核', '三个产品里现有的图标都还没有替换', 'bob-api.com 现在用的是六边形 B', 'AI Helper 现在用的是彩色无限符号', 'AI Helper 的替换包里没有 ios/、android/ 和 dmg-background.png']], ['建议的下一步', ['请设计师审核标志和三档底色', '先换 Bob Work 的图标（改动最小）', '再换 AI Helper 的图标和官网图标', '最后换 bob-api.com 的页头标志和 favicon', '每换一个产品，在真实环境里检查一遍小尺寸']]]
  cols.forEach(([t, list], i) => { const x = M + i * 6.17; box(s, x, 1.85, 5.97, 3.7, SOFT); txt(s, t, x + 0.35, 2.1, 5.2, 0.4, { fontSize: 20, bold: true }); txt(s, bullets(list), x + 0.35, 2.7, 5.2, 2.7, {}) })
}
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: section })
  LIST.forEach((p, i) => pic(s, K(p, 'app-icon/macos/app-icon-macos-1024.png'), 3.67 + i * 2.0, 1.5, 2.0, 2.0))
  txt(s, 'Bob 品牌家族视觉设计 v2.0', M, 3.9, W - 2 * M, 0.7, { fontSize: 32, bold: true, color: WHITE, align: 'center', valign: 'middle' })
  txt(s, 'github.com/d100000/BobAIDesign', M, 4.7, W - 2 * M, 0.4, { fontSize: 16, color: 'CFD3D6', align: 'center' })
}

// ---------- 写文件，再把主题颜色写进去（pptxgenjs 只会写字体） ----------
await pres.writeFile({ fileName: OUT })
{
  const zip = await JSZip.loadAsync(fs.readFileSync(OUT))
  const f = 'ppt/theme/theme1.xml'
  const c = THEME.colors
  const scheme = `<a:clrScheme name="${THEME.name}">${['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink'].map(k => `<a:${k}><a:srgbClr val="${c[k]}"/></a:${k}>`).join('')}</a:clrScheme>`
  const xml = await zip.file(f).async('string')
  if (!/<a:clrScheme[\s\S]*?<\/a:clrScheme>/.test(xml)) throw new Error('主题里找不到颜色方案')
  zip.file(f, xml.replace(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/, scheme).replace(/<a:theme([^>]*) name="[^"]*"/, `<a:theme$1 name="${THEME.name}"`))
  fs.writeFileSync(OUT, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }))
}
fs.rmSync(path.join(ROOT, '.render'), { recursive: true, force: true })
console.log('deck done', (fs.statSync(OUT).size / 1048576).toFixed(1) + ' MB')
