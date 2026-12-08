// 家族级物料：共用标志、三个产品并排图、家族变量，以及《Bob 品牌家族视觉规范》（HTML + PDF + 每页 PNG）。
// 先生成三个产品（build.mjs、build-pages.mjs），再运行本脚本。
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { ROOT, C, PRODUCTS, dep, contrast } from './brand.mjs'

const sharp = dep('sharp')
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bob-family-'))
const RENDER = path.join(ROOT, '.render')
const FAM = path.join(ROOT, 'family')
const LIST = Object.values(PRODUCTS)
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to) }
function chrome(args) {
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${TMP}`, '--virtual-time-budget=5000', ...args], { stdio: 'pipe' })
}
const shot = (file, W, H, out, scale = 1) => { fs.mkdirSync(path.dirname(out), { recursive: true }); chrome([`--force-device-scale-factor=${scale}`, `--window-size=${W},${H}`, `--screenshot=${out}`, pathToFileURL(file).href]) }
const fonts = base => [300, 400, 500].map(w => `@font-face{font-family:Montserrat;font-weight:${w};src:url(${base}shared/fonts/montserrat-${{ 300: 'light', 400: 'regular', 500: 'medium' }[w]}.woff2) format("woff2")}`).join('')
const S = (p, rel) => `products/${p.slug}/01-standard/${rel}`
const L = (p, rel) => `products/${p.slug}/02-simplified/${rel}`

// ---------- 1. 共用标志：三个产品完全相同，从 Bob Work 的物料里取一份 ----------
const src = path.join(ROOT, 'products/bob-work')
for (const v of ['color', 'reverse', 'black', 'white']) {
  copy(path.join(src, `01-standard/logo/svg/mark-${v}.svg`), path.join(FAM, `mark/svg/mark-${v}.svg`))
  copy(path.join(src, `01-standard/logo/svg/mark-micro-${v}.svg`), path.join(FAM, `mark/svg/mark-micro-${v}.svg`))
  copy(path.join(src, `02-simplified/logo/svg/mark-${v}.svg`), path.join(FAM, `mark/svg/mark-line-${v}.svg`))
  copy(path.join(src, `02-simplified/logo/svg/mark-micro-${v}.svg`), path.join(FAM, `mark/svg/mark-line-micro-${v}.svg`))
  for (const h of [256, 1024]) {
    copy(path.join(src, `01-standard/logo/png/mark-${v}-${h}.png`), path.join(FAM, `mark/png/mark-${v}-${h}.png`))
    copy(path.join(src, `02-simplified/logo/png/mark-${v}-${h}.png`), path.join(FAM, `mark/png/mark-line-${v}-${h}.png`))
  }
}

// ---------- 2. 家族变量 ----------
write(path.join(FAM, 'tokens/products.json'), JSON.stringify({
  $schema: 'Bob 品牌家族 v2.0', brand: { blue: C.blue[600], cursor: C.cyan[500], ink: C.ink },
  products: Object.fromEntries(LIST.map(p => [p.slug, { name: p.name, short: p.short, role: p.role, platform: p.platform, url: p.url, tone: p.tone, tile: p.tile, flat: p.flat, cursor: p.cursor }])),
}, null, 2) + '\n')
write(path.join(FAM, 'tokens/family.css'), `/* Bob 品牌家族：每个产品的图标底色。由 shared/source/build-family.mjs 生成，不要手改。 */\n:root {\n  --bob-blue: ${C.blue[600]};\n  --bob-cursor: ${C.cyan[500]};\n${LIST.map(p => `  --${p.slug}-flat: ${p.flat};\n  --${p.slug}-tile: linear-gradient(135deg, ${p.tile[0]} 0%, ${p.tile[1]} 50%, ${p.tile[2]} 100%);`).join('\n')}\n}\n`)

// ---------- 3. 三个产品并排图 ----------
const base = `*{box-sizing:border-box;margin:0}body{font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}`
const lineup = (dark, W, H) => `<!doctype html><meta charset="utf-8"><style>${fonts('../')}${base}body{width:${W}px;height:${H}px;background:${dark ? C.page : '#fff'};color:${dark ? '#fff' : C.ink};display:flex;align-items:center;justify-content:center;gap:${W * 0.07}px}
figure{text-align:center}img{width:${W * 0.2}px;display:block;margin:0 auto}b{display:block;font:500 ${W * 0.024}px Montserrat;margin-top:${W * 0.006}px}span{display:block;font-size:${W * 0.0125}px;margin-top:${W * 0.006}px;opacity:.6}</style>
${LIST.map(p => `<figure><img src="../${S(p, 'app-icon/svg/app-icon-macos.svg')}"><b>${p.name}</b><span>${p.role}</span></figure>`).join('')}`
const lockups = (dark, W, H) => `<!doctype html><meta charset="utf-8"><style>${base}body{width:${W}px;height:${H}px;background:${dark ? C.page : '#fff'};display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:${H * 0.1}px;padding-left:${W * 0.12}px}img{height:${H * 0.13}px}</style>
${LIST.map(p => `<img src="../${S(p, `logo/svg/lockup-horizontal-tile-${dark ? 'reverse' : 'color'}.svg`)}">`).join('')}`
const banner = (W, H) => `<!doctype html><meta charset="utf-8"><style>${fonts('../')}${base}body{width:${W}px;height:${H}px;color:#fff;background:radial-gradient(ellipse 70% 90% at 80% 45%,rgba(53,107,190,.55) 0%,rgba(32,74,126,.28) 38%,rgba(10,10,10,0) 72%),${C.page};display:flex;align-items:center;justify-content:space-between;padding:0 ${W * 0.07}px}
h1{font:500 ${H * 0.105}px Montserrat,"PingFang SC";letter-spacing:.01em}p{font-size:${H * 0.043}px;margin-top:${H * 0.035}px;opacity:.62;letter-spacing:.03em}.i{display:flex;gap:${W * 0.012}px}.i img{width:${H * 0.34}px}</style>
<div><h1>Bob 品牌家族</h1><p>一个标志 · 三个产品 · Bob API / Bob Work / Bob AI Helper</p></div><div class="i">${LIST.map(p => `<img src="../${S(p, 'app-icon/svg/app-icon-macos.svg')}">`).join('')}</div>`
for (const [name, html, W, H] of [
  ['lineup-app-icons-light-2400x900', lineup(false, 2400, 900), 2400, 900], ['lineup-app-icons-dark-2400x900', lineup(true, 2400, 900), 2400, 900],
  ['lineup-lockups-light-1600x900', lockups(false, 1600, 900), 1600, 900], ['lineup-lockups-dark-1600x900', lockups(true, 1600, 900), 1600, 900],
  ['family-banner-1280x640', banner(1280, 640), 1280, 640], ['family-og-1200x630', banner(1200, 630), 1200, 630],
]) {
  const f = path.join(RENDER, `${name}.html`)
  write(f, html)
  shot(f, W, H, path.join(FAM, `lineup/${name}.png`))
}

// ---------- 4. 家族规范 ----------
const TOTAL = 11
let no = 0
const page = (cls, kicker, body) => { no += 1; return `<section class="page ${cls}" id="p${no}">${kicker ? `<div class="kicker">${kicker}</div>` : ''}${body}<div class="foot"><span>Bob 品牌家族视觉规范 v2.0</span><span>${String(no).padStart(2, '0')} / ${TOTAL}</span></div></section>` }
const grad = p => `linear-gradient(135deg,${p.tile.join(',')})`
const treeOf = (dir, depth = 2, pre = '') => fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules').map(e => `${pre}${e.name}/\n${depth > 1 ? treeOf(path.join(dir, e.name), depth - 1, pre + '  ') : ''}`).join('')
const platformRows = {
  'bob-api': [['页头标志', 'logo/svg/lockup-horizontal-color.svg（深色页头用 -reverse）'], ['浏览器图标', 'web/ 整个文件夹放到站点根目录，head-snippet.html 放进 &lt;head&gt;'], ['bob-api 仓库', 'dev/site-resources/ 覆盖 web/public/ 里的 logo.png、favicon.ico、og-image.jpg'], ['后台 Logo 地址', 'dev/site-resources/logo-1024.png 上传后填入「系统设置」'], ['分享图、公众号', 'social/og-image-1200x630.png、wechat-cover-900x383.png'], ['界面变量', 'dev/tokens/tokens.css（--bw-product 是天蓝）']],
  'bob-work': [['安装包图标', 'app-icon/macos/AppIcon.icns、app-icon/windows/app.ico'], ['harness 资源', 'dev/desktop-resources/ 覆盖 harness/apps/desktop/resources/'], ['菜单栏、托盘', 'tray/macos/trayTemplate*.png、tray/windows/tray.ico'], ['界面内标志', 'dev/react/BobMark.tsx（24px 及以下自动换小尺寸版）'], ['项目首页', 'web/ 整个文件夹 + head-snippet.html'], ['GitHub 预览图', 'social/github-social-1280x640.png']],
  'ai-helper': [['Tauri 图标', 'dev/tauri-icons/ 覆盖 src-tauri/icons/（32x32、128x128、icon.icns、icon.ico、Square*Logo…）'], ['界面与 README', 'dev/public/ 覆盖 public/（logo.png、brand-logo.png、favicon.ico）'], ['菜单栏', 'dev/tauri-icons/tray/macos/statusTemplate*.png，设 icon_as_template(true)'], ['界面内标志', 'dev/react/BobMark.tsx'], ['官网 helper.bob-api.com', 'web/ 整个文件夹 + head-snippet.html'], ['GitHub 预览图', 'social/github-social-1280x640.png']],
}
const platformPage = p => page('', `落地 · ${p.name}`, `<div class="pf"><div><img class="pf-icon" src="${S(p, 'app-icon/svg/app-icon-macos.svg')}"><h1>${p.name}</h1><p class="lead">${p.role} · ${p.platformName}<br>${p.url}</p><img class="pf-lk" src="${S(p, 'logo/svg/lockup-horizontal-color.svg')}"><p class="small">物料在 <b>products/${p.slug}/</b>。标准版在 01-standard，简化版在 02-simplified，两边文件名相同。完整规范见同目录的《${p.file}-品牌视觉规范.html》。</p></div>
<table class="spec"><tr><th>用在哪</th><th>用哪个文件（相对 products/${p.slug}/01-standard/）</th></tr>${platformRows[p.slug].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>`)

const pages = []
pages.push(page('dark cover', '', `<div class="glow"></div><div class="cv-icons">${LIST.map(p => `<img src="${S(p, 'app-icon/svg/app-icon-macos.svg')}">`).join('')}</div><div class="cv-text"><div class="cv-title">Bob 品牌家族视觉规范</div><div class="cv-meta">一个标志 · 三个产品 · v2.0 · 2026 年 12 月</div></div>`))
pages.push(page('', '品牌架构', `<h1>一个标志，三个产品</h1><p class="lead">Bob API、Bob Work、Bob AI Helper 用同一个标志：字母 B，上面的空心是提示符「&gt;」，下面的空心是光标「_」。形状、比例、字体全部相同，不为任何产品单独改图形。</p>
<div class="arch">${LIST.map(p => `<div class="card"><img src="${S(p, 'app-icon/svg/app-icon-round.svg')}"><h2>${p.name}</h2><p>${p.role}<br><span>${p.platformName} · ${p.url.replace('https://', '')}</span></p><i style="background:${grad(p)}"></i><em>底色：${p.tone}</em></div>`).join('')}</div>
<div class="same"><div><b>三个产品相同</b>标志的形状和网格 · 字标字体（Montserrat Medium）· 组合比例 · 黑、白单色版 · 中性灰、状态色、圆角、间距 · 两套方案（标准版、简化版）</div><div><b>三个产品不同</b>产品名（字标文字）· 图标底色（同一个蓝色的浅、中、深三档）· 标准版瓷砖里的光标颜色 · 各自平台的文件格式</div></div>`))
pages.push(page('', '共用标志', `<h1>标志本身不随产品变色</h1><p class="lead">不带底色的标志只有四种颜色版本，三个产品完全一样：浅色底用彩色或纯黑，深色底用反白或纯白。产品之间的区别只出现在图标底色和产品名上。文件在 family/mark/。</p>
<div class="marks">${[['color', '#fff', '彩色'], ['reverse', C.page, '反白'], ['black', '#fff', '纯黑'], ['white', '#000', '纯白']].map(([v, bg, t]) => `<figure><div style="background:${bg}"><img src="family/mark/svg/mark-${v}.svg"><img src="family/mark/svg/mark-line-${v}.svg"></div><figcaption><b>${t}</b>实心（标准版）和线条（简化版）</figcaption></figure>`).join('')}</div>`))
pages.push(page('', '产品底色', `<h1>同一个蓝，三档深浅</h1><p class="lead">两个桌面应用会并排出现在程序坞和任务栏里，图标完全一样就分不清。所以每个产品的图标底色取同一个蓝色的一档：平台最浅，桌面智能体居中，工具最深。底色只用在图标瓷砖、带图标的组合和分享图上。</p>
<table class="spec tones"><tr><th>产品</th><th>底色</th><th>标准版渐变（135°）</th><th>简化版纯色</th><th>光标</th><th>白色标志的对比度</th></tr>
${LIST.map(p => `<tr><td><b>${p.name}</b></td><td>${p.tone}</td><td><i style="background:${grad(p)}"></i>${p.tile.join(' → ')}</td><td><i style="background:${p.flat}"></i>${p.flat}</td><td><i style="background:linear-gradient(90deg,${p.cursor.join(',')})"></i>${p.cursor[1]}</td><td>${contrast('#FFFFFF', p.flat)}</td></tr>`).join('')}</table>
<ul class="rules"><li>Bob API 的天蓝取自官网现在的主色 #3EA4EC，官网不需要改主题色。</li><li>Bob Work 的 Bob 蓝 #1D63F0 也是整个家族的品牌主色，链接、按钮、焦点都用它。</li><li>以后有新产品，从 Bob 蓝色阶里取一档还没用过的，并保证白色标志在上面的对比度不低于 3。不引入蓝色以外的色相。</li></ul>`))
pages.push(page('', '产品组合标志', `<h1>产品名怎么和标志放在一起</h1><p class="lead">三个产品的组合比例相同：横版里标志高 1.5C、间距 0.6C；带图标的横版里图标高 2.1C、间距 0.5C（C 是字标的大写高度）。产品全名是 Bob API、Bob Work、Bob AI Helper；界面里可以简称 AI Helper，标志组合里用全名。</p>
<div class="lks">${LIST.map(p => `<div><img src="${S(p, 'logo/svg/lockup-horizontal-color.svg')}"><img src="${S(p, 'logo/svg/lockup-horizontal-tile-color.svg')}"></div>`).join('')}</div><div class="lks dk">${LIST.map(p => `<div><img src="${S(p, 'logo/svg/lockup-horizontal-reverse.svg')}"><img src="${L(p, 'logo/svg/lockup-horizontal-tile-reverse.svg')}"></div>`).join('')}</div>`))
pages.push(page('soft', '应用图标', `<h1>并排时一眼分得清</h1><p class="lead">上排是标准版（渐变瓷砖，用于安装包、官网、应用商店），下排是简化版（纯色瓷砖和线条标志，用于界面内、文档、单色场合）。32px 及以下自动换成 16 格小尺寸版。</p>
<div class="dock">${LIST.map(p => `<img src="${S(p, 'app-icon/svg/app-icon-macos.svg')}">`).join('')}</div><div class="dock dk">${LIST.map(p => `<img src="${S(p, 'app-icon/svg/app-icon-macos.svg')}">`).join('')}</div>
<div class="row2">${LIST.map(p => `<figure><img src="${L(p, 'app-icon/svg/app-icon-round.svg')}" style="width:96px"><img src="${S(p, 'app-icon/png/app-icon-32.png')}" style="width:32px"><img src="${S(p, 'app-icon/png/app-icon-16.png')}" style="width:16px"><figcaption>${p.name}</figcaption></figure>`).join('')}</div>`))
pages.push(...LIST.map(platformPage))
pages.push(page('', '一起出现时', `<h1>三个产品一起出现</h1><div class="tog"><div><img src="family/lineup/lineup-lockups-light-1600x900.png"></div><div><ul class="rules"><li><b>顺序</b>固定为 Bob API、Bob Work、Bob AI Helper：平台在前，产品在后。</li><li><b>大小</b>三个图标一样大，组合标志按字标大写高度对齐，不要让某一个更大。</li><li><b>间距</b>图标之间至少留半个图标宽；组合标志之间至少留一个 C。</li><li><b>背书</b>Bob Work 和 Bob AI Helper 需要说明归属时，在关于页或页脚写一行「Bob API 出品」，用界面字体和次要文字颜色，不要拼进标志里。</li><li><b>家族整体</b>只代表整个家族、不特指某个产品时（例如本仓库的头像），用 Bob 蓝的标志，不加产品名。</li></ul>
<div class="dont"><b>不要这样做</b>把一个产品的底色用到另一个产品上 · 给不带底色的标志换成天蓝或午夜蓝 · 自己调第四种底色 · 给某个产品单独改 B 的形状 · 在同一个画面里混用标准版和简化版</div></div></div>`))

const guideCss = `${fonts('')}@page{size:1600px 900px;margin:0}*{box-sizing:border-box}html{background:#D9DDE3}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:1600px;height:900px;margin:32px auto;background:#fff;overflow:hidden;padding:80px 96px 96px;break-after:page;box-shadow:0 12px 40px rgba(15,17,21,.12)}
@media screen{.page{zoom:var(--z,1)}}@media print{html{background:none}.page{margin:0;box-shadow:none}}
body.shot .page{display:none;margin:0;box-shadow:none;zoom:1}body.shot .page.on{display:block}
.page.dark{background:${C.page};color:#fff}.page.soft{background:#F5F6F8}
.kicker{font:500 13px/1 Montserrat,"PingFang SC";letter-spacing:.16em;color:${C.blue[600]};margin-bottom:18px}
h1{font:600 40px/1.25 Montserrat,-apple-system,"PingFang SC";letter-spacing:-.01em;margin:0 0 14px}h2{font:500 24px/1.3 Montserrat,"PingFang SC";margin:14px 0 6px}
.lead{font-size:17px;line-height:1.75;color:${C.neutral[700]};max-width:1040px;margin:0 0 28px}.small{font-size:13px;line-height:1.7;color:${C.neutral[700]}}
.foot{position:absolute;left:96px;right:96px;bottom:34px;display:flex;justify-content:space-between;font:500 12px/1 Montserrat,"PingFang SC";color:${C.neutral[500]};letter-spacing:.04em}
figure{margin:0}figcaption{font-size:13px;line-height:1.6;color:${C.neutral[700]};margin-top:10px}figcaption b{display:block;color:${C.ink};font-size:15px}
table.spec{border-collapse:collapse;font-size:14px;width:100%}.spec td,.spec th{padding:11px 14px 11px 0;border-bottom:1px solid ${C.neutral[200]};text-align:left;vertical-align:middle;line-height:1.6}.spec th{font-weight:600;font-size:12px;color:${C.neutral[600]}}
.glow{position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 70% 40%,rgba(53,107,190,.55) 0%,rgba(32,74,126,.25) 40%,rgba(10,10,10,0) 72%)}
.cv-icons{position:absolute;right:96px;top:150px;display:flex;gap:8px}.cv-icons img{width:300px}.cv-text{position:absolute;left:96px;bottom:140px}.cv-title{font-size:60px;font-weight:600;letter-spacing:.04em}.cv-meta{margin-top:18px;font:400 20px Montserrat,"PingFang SC";color:${C.neutral[400]}}
.arch{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}.card{background:${C.neutral[50]};border-radius:20px;padding:28px 32px;box-shadow:inset 0 0 0 1px ${C.neutral[200]}}.card img{width:84px}.card p{font-size:15px;line-height:1.7;margin:0 0 14px}.card span{color:${C.neutral[700]};font-size:13px}.card i{display:block;height:14px;border-radius:7px}.card em{display:block;font-style:normal;font-size:13px;color:${C.neutral[700]};margin-top:8px}
.same{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:26px;font-size:14px;line-height:1.8;color:${C.neutral[700]}}.same b{display:block;color:${C.ink};font-size:15px;margin-bottom:4px}
.marks{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.marks div{height:300px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:44px;box-shadow:inset 0 0 0 1px ${C.neutral[200]}}.marks img{height:120px}
.tones i{display:inline-block;width:64px;height:28px;border-radius:8px;vertical-align:middle;margin-right:12px}.tones td{font-family:"SF Mono",Menlo,monospace;font-size:13px}.tones td:nth-child(-n+2){font-family:inherit;font-size:15px}
.rules{margin:26px 0 0;padding-left:20px;font-size:15px;line-height:1.95;color:${C.neutral[700]}}.rules b{color:${C.ink};margin-right:8px}
.lks{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:20px}.lks div{height:230px;border-radius:16px;box-shadow:inset 0 0 0 1px ${C.neutral[200]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}.lks.dk div{background:${C.page};height:210px}.lks img{height:44px}.lks img+img{height:56px}
.dock{display:inline-flex;gap:6px;padding:14px 22px;border-radius:32px;background:rgba(255,255,255,.75);box-shadow:inset 0 0 0 1px ${C.neutral[200]};margin-right:28px}.dock.dk{background:#1E1F22}.dock img{width:150px}
.row2{display:flex;gap:90px;margin-top:34px}.row2 figure{display:flex;align-items:flex-end;gap:16px}.row2 figcaption{margin:0 0 4px 6px}
.pf{display:grid;grid-template-columns:480px 1fr;gap:72px;align-items:start}.pf-icon{width:150px;margin:-14px 0 6px -14px}.pf-lk{height:46px;display:block;margin:6px 0 26px}.pf .spec td:first-child{white-space:nowrap;color:${C.neutral[700]}}
.tog{display:grid;grid-template-columns:600px 1fr;gap:56px}.tog img{width:600px;border-radius:16px;box-shadow:inset 0 0 0 1px ${C.neutral[200]};border:1px solid ${C.neutral[200]}}.tog .rules{margin-top:0}
.dont{margin-top:24px;padding:18px 22px;border-radius:14px;background:#FEF2F2;color:#7A1C1C;font-size:14px;line-height:1.8}.dont b{display:block;margin-bottom:2px}`
const script = `<script>(function(){var m=/^#shot-p(\\d+)$/.exec(location.hash);if(m){document.body.classList.add('shot');document.getElementById('p'+m[1]).classList.add('on');return}function fit(){document.documentElement.style.setProperty('--z',Math.min(1,(innerWidth-32)/1600))}fit();addEventListener('resize',fit)})()</script>`
const guide = path.join(ROOT, 'Bob-品牌家族视觉规范.html')
const render = () => `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Bob 品牌家族视觉规范 v2.0</title><link rel="icon" href="products/bob-work/01-standard/web/favicon.svg"><style>${guideCss}</style></head><body>${pages.join('\n')}${script}</body></html>\n`
pages.push(page('', '文件目录', `<h1>文件在哪</h1><div class="pf"><div><p class="lead">每个产品一个文件夹，里面是标准版和简化版两套，结构完全相同。家族共用的东西在 family/。给 AI 用的技能在 skills/bob-brand/，它会按「产品 → 方案 → 颜色版本 → 文件」的顺序找到要用的文件。</p><table class="spec">${[['logo/', '标志、字标、组合（SVG、PNG、PDF）'], ['app-icon/', 'macOS、Windows、Linux 应用图标'], ['tray/', '菜单栏和托盘图标'], ['web/', '站点图标、manifest、&lt;head&gt; 片段'], ['social/', '分享图、头像、头图、公众号封面'], ['hires/', '4096px 高清图、4K 主视觉'], ['thumbs/', '缩略图'], ['dev/', '设计变量、React 组件、所在平台的替换包']].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></div>
<pre style="font:13px/1.75 'SF Mono',Menlo,monospace;background:${C.neutral[50]};border-radius:16px;padding:24px 28px;margin:0;height:640px;overflow:hidden">${['family', 'products', 'shared', 'skills'].filter(d => fs.existsSync(path.join(ROOT, d))).map(d => `${d}/\n${treeOf(path.join(ROOT, d), d === 'products' ? 2 : 1, '  ')}`).join('')}</pre></div>`))
write(guide, render())
for (let i = 1; i <= TOTAL; i++) {
  const out = path.join(FAM, `guidelines/pages/page-${String(i).padStart(2, '0')}.png`)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  chrome(['--force-device-scale-factor=1', '--window-size=1600,900', `--screenshot=${out}`, pathToFileURL(guide).href + `#shot-p${i}`])
}
chrome(['--no-pdf-header-footer', `--print-to-pdf=${path.join(FAM, 'guidelines/Bob-品牌家族视觉规范.pdf')}`, pathToFileURL(guide).href])
// 总览缩略图
const comps = []
for (let i = 0; i < TOTAL; i++) comps.push({ input: await sharp(path.join(FAM, `guidelines/pages/page-${String(i + 1).padStart(2, '0')}.png`)).resize(480, 270).toBuffer(), left: 24 + (i % 4) * 504, top: 24 + Math.floor(i / 4) * 294 })
await sharp({ create: { width: 24 + 4 * 504, height: 24 + 3 * 294, channels: 4, background: '#D9DDE3' } }).composite(comps).png().toFile(path.join(ROOT, 'overview.png'))
fs.rmSync(RENDER, { recursive: true, force: true })
fs.rmSync(TMP, { recursive: true, force: true })
console.log('family done')
