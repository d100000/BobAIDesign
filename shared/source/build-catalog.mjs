// 生成《物料说明.html》：按产品和类别列出全部物料，带预览图、文件名、尺寸和用途。
// 页面里的图片和链接都指向仓库里的文件，整个仓库下载后可以离线打开。
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, C, PRODUCTS } from './brand.mjs'
import { group, sorted, walk } from './files.mjs'

const LIST = Object.values(PRODUCTS)
const KITS = [['01-standard', '标准版'], ['02-simplified', '简化版']]
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const kb = n => n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`
const dark = f => /reverse|white|on-dark|trayTemplate/.test(f) ? (f.includes('trayTemplate') ? ' light' : ' dark') : ''
const CATS = [
  ['logo', '标志与组合', '标志、16 格小尺寸版、字标、横版组合、带图标的横版组合、竖版组合。每种都有彩色、反白、纯黑、纯白四版，格式有 SVG、PNG 和矢量 PDF。', '页头、文档、PPT、合作方列表、印刷',
    ['logo/svg/lockup-horizontal-color.svg', 'logo/svg/lockup-horizontal-tile-color.svg', 'logo/svg/lockup-stacked-color.svg', 'logo/svg/lockup-horizontal-reverse.svg', 'logo/svg/mark-color.svg', 'logo/svg/mark-black.svg', 'logo/svg/mark-micro-color.svg', 'logo/svg/wordmark-ink.svg']],
  ['app-icon', '应用图标', 'macOS 的 AppIcon.icns 和 iconset、Windows 的 app.ico、16 到 1024 的 PNG、黑白版、SVG 母版和 PDF。32px 及以下自动用小尺寸版。', '安装包、程序坞、任务栏、应用商店',
    ['app-icon/svg/app-icon-macos.svg', 'app-icon/svg/app-icon-windows.svg', 'app-icon/svg/app-icon-round.svg', 'app-icon/svg/app-icon-black.svg', 'app-icon/svg/app-icon-white.svg', 'app-icon/png/app-icon-64.png', 'app-icon/png/app-icon-32.png', 'app-icon/png/app-icon-16.png']],
  ['tray', '菜单栏与托盘', 'macOS 菜单栏模板图（黑色，系统自动适配深浅色）和 Windows 托盘图标。', 'macOS 菜单栏、Windows 托盘',
    ['tray/macos/trayTemplate@3x.png', 'tray/windows/tray-48.png', 'tray/windows/tray-32.png', 'tray/windows/tray-16.png']],
  ['web', '站点图标', 'favicon.ico、favicon.svg、各尺寸 PNG、apple-touch-icon、Android 图标和自适应图标、Safari 固定标签图标、Windows 磁贴、site.webmanifest，以及可以直接粘贴的 head-snippet.html。', '网站根目录和 <head>',
    ['web/favicon-96x96.png', 'web/favicon-32x32.png', 'web/favicon-16x16.png', 'web/apple-touch-icon.png', 'web/android-chrome-192x192.png', 'web/maskable-icon-192x192.png', 'web/og-image.png']],
  ['social', '分享图与头像', '分享图 1200×630、GitHub 预览图 1280×640、X 头图 1500×500、公众号封面 900×383、主视觉 1920×1080，方形和圆形头像。', '链接预览、社交媒体、公众号、发布物料',
    ['social/og-image-1200x630.png', 'social/x-header-1500x500.png', 'social/wechat-cover-900x383.png', 'social/keyvisual-1920x1080.png', 'social/avatar-square-400.png', 'social/avatar-circle-400.png']],
  ['hires', '高清图', '4096px 的应用图标、标志、横版和竖版组合、字标，以及 3840×2160 的主视觉。文件大，页面里只放缩小后的预览。', '印刷、大屏、发布会', ['thumbs/app-icon-256.png', 'thumbs/lockup-horizontal-on-light-480x270.png', 'social/keyvisual-1920x1080.png']],
  ['thumbs', '缩略图', '64、128、256 的应用图标，以及标志和组合放在浅色底、深色底上的小预览。', '列表、文档插图、聊天里发预览',
    ['thumbs/app-icon-128.png', 'thumbs/mark-on-light-256.png', 'thumbs/mark-on-dark-256.png', 'thumbs/lockup-horizontal-on-light-480x270.png', 'thumbs/lockup-horizontal-on-dark-480x270.png', 'thumbs/lockup-stacked-on-light-320.png']],
  ['dev', '研发文件', '设计变量（tokens.css、tokens.json、Tailwind 预设）、React 标志组件 BobMark.tsx，以及文件名和产品仓库一致的替换包。', '写代码时引用；给产品换图标时整包覆盖', []],
]

function fileList(base, cat) {
  const dir = path.join(base, cat)
  const files = walk(dir)
  const byDir = new Map()
  for (const f of files) { const d = path.dirname(f) === '.' ? '' : path.dirname(f) + '/'; if (!byDir.has(d)) byDir.set(d, []); byDir.get(d).push(path.basename(f)) }
  const size = files.reduce((a, f) => a + fs.statSync(path.join(dir, f)).size, 0)
  return { count: files.length, size, rows: [...byDir].sort(([a], [b]) => a.localeCompare(b)).map(([d, names]) => `<tr><td><code>${cat}/${d}</code></td><td>${group(sorted(names)).map(n => `<code>${esc(n)}</code>`).join(' ')}</td></tr>`).join('') }
}
function productSection(p) {
  const base = `products/${p.slug}`
  const cats = CATS.map(([cat, title, desc, use, previews]) => {
    const std = fileList(path.join(ROOT, base, '01-standard'), cat)
    const rows = KITS.map(([k, kn]) => previews.length ? `<div class="strip"><span class="kn">${kn}</span>${previews.map(f => `<a class="pv${dark(f)}" href="${base}/${k}/${f}" title="${f}"><img loading="lazy" src="${base}/${k}/${f}" alt="${f}"></a>`).join('')}</div>` : '').join('')
    return `<article class="cat" id="${p.slug}-${cat}"><header><h3>${title} <code>${cat}/</code></h3><span class="meta">每套 ${std.count} 个文件 · ${kb(std.size)}</span></header><p>${esc(desc)}</p><p class="use"><b>用在</b>${esc(use)}</p>${rows}
<details><summary>全部文件（标准版和简化版的文件名相同）</summary><table>${std.rows}</table><p class="path">位置：<a href="${base}/01-standard/${cat}/">${base}/01-standard/${cat}/</a> · <a href="${base}/02-simplified/${cat}/">${base}/02-simplified/${cat}/</a></p></details></article>`
  }).join('')
  return `<section class="product" id="${p.slug}"><div class="phead"><img src="${base}/01-standard/app-icon/svg/app-icon-macos.svg" alt=""><div><h2>${p.name}</h2><p>${p.role} · ${p.platformName} · <a href="${p.url}">${p.url.replace('https://', '')}</a></p>
<p class="tone"><i style="background:linear-gradient(135deg,${p.tile.join(',')})"></i>图标底色：${p.tone} ${p.tile[1]}　<i style="background:${p.flat}"></i>简化版纯色 ${p.flat}</p>
<p class="links"><a href="${base}/${p.file}-品牌视觉规范.html">产品规范（20 页）</a><a href="${base}/guidelines/${p.file}-品牌视觉规范.pdf">PDF</a><a href="${base}/01-standard/">标准版文件夹</a><a href="${base}/02-simplified/">简化版文件夹</a></p></div>
<nav class="cnav">${CATS.map(([cat, title]) => `<a href="#${p.slug}-${cat}">${title}</a>`).join('')}</nav></div>${cats}</section>`
}
const fam = walk(path.join(ROOT, 'family'))
const total = LIST.reduce((a, p) => a + walk(path.join(ROOT, 'products', p.slug)).length, 0) + fam.length
const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bob 品牌家族 · 物料说明</title><link rel="icon" href="products/bob-work/01-standard/web/favicon.svg"><style>
@font-face{font-family:Montserrat;font-weight:500;src:url(shared/fonts/montserrat-medium.woff2) format("woff2")}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:72px}body{margin:0;font:15px/1.7 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:${C.ink};background:#F5F6F8;-webkit-font-smoothing:antialiased}
a{color:${C.blue[600]};text-decoration:none}a:hover{text-decoration:underline}code{font:12.5px/1.6 "SF Mono",Menlo,Consolas,monospace;background:${C.neutral[100]};border-radius:5px;padding:1px 6px;white-space:nowrap}
.top{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border-bottom:1px solid ${C.neutral[200]};display:flex;align-items:center;gap:22px;padding:12px 32px;font-size:14px;overflow-x:auto;white-space:nowrap}.top img{height:24px}.top b{font:500 16px Montserrat,"PingFang SC"}
main{max-width:1180px;margin:0 auto;padding:40px 32px 96px}h1{font:600 38px/1.25 Montserrat,-apple-system,"PingFang SC";margin:0 0 12px}h2{font:600 28px/1.3 Montserrat,-apple-system,"PingFang SC";margin:0 0 4px}h3{font-size:19px;margin:0}
.lead{font-size:17px;color:${C.neutral[700]};max-width:820px;margin:0 0 28px}.rule{font:15px "SF Mono",Menlo,monospace;background:${C.ink};color:#fff;border-radius:14px;padding:16px 22px;margin:0 0 20px;overflow-x:auto}
.pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:56px}.pick div,.cat,.fam{background:#fff;border-radius:18px;padding:24px 28px;box-shadow:0 1px 2px rgba(15,17,21,.06)}.pick b{display:block;font-size:16px;margin-bottom:4px}.pick p{margin:0;color:${C.neutral[700]};font-size:14px}
.product{margin-top:72px}.phead{display:grid;grid-template-columns:132px 1fr;gap:8px 20px;align-items:center;margin-bottom:20px}.phead>img{width:132px;margin-left:-12px}.phead p{margin:2px 0;color:${C.neutral[700]}}
.tone i{display:inline-block;width:44px;height:18px;border-radius:6px;vertical-align:-3px;margin-right:8px}.links a,.cnav a{display:inline-block;margin:8px 8px 0 0;padding:4px 14px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px ${C.neutral[200]};font-size:13px}.cnav{grid-column:1/-1}
.cat{margin-bottom:16px}.cat header{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}.cat h3 code{margin-left:8px}.meta{font-size:13px;color:${C.neutral[600]}}.cat p{margin:8px 0;color:${C.neutral[700]}}.use b{color:${C.ink};margin-right:10px}
.strip{display:flex;gap:10px;align-items:stretch;margin-top:12px;overflow-x:auto}.kn{flex:none;width:52px;font-size:12px;color:${C.neutral[600]};align-self:center}
.pv{flex:none;height:92px;min-width:92px;padding:14px 18px;border-radius:12px;background:${C.neutral[50]};box-shadow:inset 0 0 0 1px ${C.neutral[200]};display:flex;align-items:center;justify-content:center}.pv.dark{background:${C.page}}.pv.light{background:#fff}.pv img{max-height:64px;max-width:220px;display:block}
details{margin-top:14px}summary{cursor:pointer;font-size:13px;color:${C.blue[600]}}table{border-collapse:collapse;width:100%;margin-top:10px;font-size:13px}td{padding:8px 12px 8px 0;border-top:1px solid ${C.neutral[200]};vertical-align:top;line-height:2}td:first-child{width:220px}td code{white-space:normal;word-break:break-all}.path{font-size:13px}
.fam{margin-bottom:16px}.fam .strip{margin-top:14px}.fam .pv img{max-width:420px}footer{margin-top:64px;font-size:13px;color:${C.neutral[600]}}
</style></head><body>
<div class="top"><img src="family/mark/svg/mark-color.svg" alt=""><b>Bob 品牌家族 · 物料说明</b><a href="#pick">怎么选</a><a href="#family">家族共用</a>${LIST.map(p => `<a href="#${p.slug}">${p.name}</a>`).join('')}<a href="Bob-品牌家族视觉规范.html">家族规范</a><a href="使用说明.md">使用说明</a></div>
<main><h1>物料说明</h1><p class="lead">Bob API、Bob Work、Bob AI Helper 共用同一个标志。这一页列出全部 ${total} 个物料文件：每个产品有哪些类别、长什么样、文件叫什么、用在哪里。点预览图可以打开原文件。</p>
<div class="rule" id="pick">products/&lt;产品&gt;/&lt;方案&gt;/&lt;类别&gt;/&lt;文件&gt;</div>
<div class="pick"><div><b>1. 选产品</b><p><code>bob-api</code> <code>bob-work</code> <code>ai-helper</code><br>给哪个产品用就选哪个。只代表整个家族时用 <code>family/mark/</code>。</p></div><div><b>2. 选方案</b><p><code>01-standard</code> 标准版：安装包图标、官网、分享图。<br><code>02-simplified</code> 简化版：界面内、文档、单色印刷。同一个画面只用一套。</p></div><div><b>3. 选颜色版本</b><p><code>color</code> 浅色底 · <code>reverse</code> 深色底<br><code>black</code> <code>white</code> 只能用一种颜色时。24px 及以下用 <code>mark-micro</code>。</p></div></div>
<section id="family"><h2>家族共用</h2><p class="lead">不带底色的标志三个产品完全一样，放在 <code>family/</code>，共 ${fam.length} 个文件。</p>
<div class="fam"><h3>共用标志 <code>family/mark/</code></h3><p>实心版（标准版）和线条版（简化版），各有彩色、反白、纯黑、纯白四版，另有 16 格小尺寸版。SVG 和 256、1024 的 PNG。</p><div class="strip">${['mark-color', 'mark-reverse', 'mark-black', 'mark-white', 'mark-line-color', 'mark-line-reverse', 'mark-line-black', 'mark-micro-color'].map(n => `<a class="pv${dark(n)}" href="family/mark/svg/${n}.svg" title="${n}.svg"><img loading="lazy" src="family/mark/svg/${n}.svg" alt="${n}"></a>`).join('')}</div></div>
<div class="fam"><h3>三个产品并排 <code>family/lineup/</code></h3><p>应用图标并排图（浅色、深色）、组合标志并排图（浅色、深色）、家族横幅和分享图。</p><div class="strip">${sorted(fam.filter(f => f.startsWith('lineup/'))).map(f => `<a class="pv" href="family/${f}" title="${f}"><img loading="lazy" src="family/${f}" alt="${f}"></a>`).join('')}</div></div>
<div class="fam"><h3>家族变量和规范 <code>family/tokens/</code> <code>family/guidelines/</code></h3><p><a href="family/tokens/products.json">products.json</a>（三个产品的名字、底色、光标色）· <a href="family/tokens/family.css">family.css</a>（每个产品底色的 CSS 变量）· <a href="Bob-品牌家族视觉规范.html">家族规范 HTML</a> · <a href="family/guidelines/Bob-品牌家族视觉规范.pdf">PDF</a> · <a href="Bob-品牌家族视觉设计.pptx">视觉设计 PPT</a></p></div></section>
${LIST.map(productSection).join('\n')}
<footer>由 shared/source/build-catalog.mjs 生成。物料有改动时运行 npm run build 重新生成，不要手改这个页面。字体 Montserrat 使用 SIL Open Font License。</footer></main></body></html>\n`
fs.writeFileSync(path.join(ROOT, '物料说明.html'), html)
console.log('catalog done', total, 'files')
