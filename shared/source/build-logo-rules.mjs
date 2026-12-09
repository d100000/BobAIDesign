// 生成 skills/bob-logo-rules/SKILL.md：给外部 AI 用的 Logo 使用规则，单文件、自成一体。
// 正文在 logo-rules.template.md。这里填入产品数据、宽高比和标志源码，并核对文中列出的文件都真实存在。
// 运行：npm run rules（物料重新生成后也会由 npm run build 自动运行）。
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, C, PRODUCTS, contrast } from './brand.mjs'

const LIST = Object.values(PRODUCTS)
const KITS = { '01-standard': 'standard', '02-simplified': 'simplified' }
const REPO = 'https://github.com/d100000/BobAIDesign'
const BASE = 'https://raw.githubusercontent.com/d100000/BobAIDesign/main'
const OUT = path.join(ROOT, 'skills/bob-logo-rules/SKILL.md')
const tpl = fs.readFileSync(path.join(import.meta.dirname, 'logo-rules.template.md'), 'utf8')

// ---------- 文中列出的文件：花括号展开后逐个核对 ----------
const V = '{color,reverse,black,white}'
const LOGO = [`svg/lockup-horizontal-${V}.svg`, `png/lockup-horizontal-${V}-{64,128,256}.png`, `svg/lockup-horizontal-tile-${V}.svg`, `png/lockup-horizontal-tile-${V}-{64,128,256}.png`,
  `svg/lockup-stacked-${V}.svg`, `png/lockup-stacked-${V}-{128,256,512}.png`, `svg/mark-${V}.svg`, `png/mark-${V}-{64,128,256,512,1024}.png`,
  `svg/mark-micro-${V}.svg`, `png/mark-micro-${V}-{16,24,32,48}.png`, 'svg/wordmark-{ink,reverse,black,white}.svg', 'png/wordmark-{ink,reverse,black,white}-{48,96,192}.png']
const KIT = [`hires/lockup-horizontal-${V}-4096w.png`, `hires/lockup-stacked-${V}-4096h.png`, 'hires/mark-{color,black,white}-4096h.png', 'hires/wordmark-ink-4096w.png',
  'app-icon/png/app-icon-{16,24,32,48,64,128,256,512,1024}.png', 'app-icon/svg/app-icon-master.svg', 'app-icon/macos/AppIcon.icns', 'app-icon/windows/app.ico',
  'web/head-snippet.html', 'social/og-image-1200x630.png', 'social/avatar-{square,circle}-{400,1024}.png']
const REPO_FILES = [`family/mark/svg/mark-${V}.svg`, `family/mark/svg/mark-line-${V}.svg`, `family/mark/svg/mark-micro-${V}.svg`, `family/mark/svg/mark-line-micro-${V}.svg`,
  'family/lineup/lineup-lockups-{light,dark}-1600x900.png', 'family/lineup/lineup-app-icons-{light,dark}-2400x900.png', 'skills/bob-brand/SKILL.md', '物料说明.html']
const expand = s => { const m = s.match(/\{([^{}]+)\}/); return m ? m[1].split(',').flatMap(x => expand(s.replace(m[0], x))) : [s] }
let checked = 0
const need = rel => { if (!fs.existsSync(path.join(ROOT, rel))) throw new Error(`规则里列了不存在的文件：${rel}`); checked++ }
for (const p of LIST) for (const [kit, kitName] of Object.entries(KITS)) {
  for (const f of LOGO.flatMap(expand)) need(`products/${p.slug}/${kit}/logo/${f}`)
  for (const f of KIT.flatMap(expand)) need(`products/${p.slug}/${kit}/${f}`)
  need(`products/${p.slug}/${kit}/logo/pdf/${p.slug}-logos-${kitName}.pdf`)
}
REPO_FILES.flatMap(expand).forEach(need)
// 核对清单和正文写的是同一批文件名
for (const f of [...LOGO, ...KIT, ...REPO_FILES]) {
  const name = f.replace(/^(hires|family\/mark\/svg|family\/lineup)\//, '')
  if (!tpl.includes(name)) throw new Error(`正文里没有提到 ${name}，清单和正文不一致`)
}

// ---------- 填入数据 ----------
const svg = name => fs.readFileSync(path.join(ROOT, 'family/mark/svg', `${name}.svg`), 'utf8').trim()
const ratio = (file, digits = 2) => {
  const [, , w, h] = fs.readFileSync(path.join(ROOT, file), 'utf8').match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number)
  return (w / h).toFixed(digits)
}
if ((svg('mark-line-color').match(new RegExp(C.blue[600], 'g')) ?? []).length !== 3) throw new Error('线条标志里 Bob 蓝出现的次数变了，改一下模板里「三处」的说法')
if ((svg('mark-micro-color').match(/<path/g) ?? []).length !== 2) throw new Error('小尺寸标志的 path 数量变了，改一下模板里「第二个 <path>」的说法')
const std = (p, f) => `products/${p.slug}/01-standard/logo/svg/${f}.svg`
const boxH = file => Number(fs.readFileSync(path.join(ROOT, file), 'utf8').match(/viewBox="([^"]+)"/)[1].split(/\s+/)[3])
// 横版组合和带图标的横版组合必须等高，正文是这样写的
for (const f of ['lockup-horizontal-color', 'lockup-horizontal-tile-color']) if (new Set(LIST.map(p => boxH(std(p, f)))).size !== 1) throw new Error(`${f} 三个产品的画布高度不一样了，改一下模板里「设成同样的高度就对齐」的说法`)
// 竖版组合和字标：名字里有下伸字母的产品画布更高，并排时要按比例放大
const taller = LIST.map(p => ({ p, stacked: boxH(std(p, 'lockup-stacked-color')) / boxH(std(LIST[0], 'lockup-stacked-color')), word: boxH(std(p, 'wordmark-ink')) / boxH(std(LIST[0], 'wordmark-ink')) })).filter(t => t.stacked > 1.005 || t.word > 1.005)
const TALL_NOTE = taller.length
  ? `竖版组合和字标里，${taller.map(t => `${t.p.name} 因为字母的下伸，画布更高：竖版的高度设成另外几个的 ${t.stacked.toFixed(2)} 倍，字标设成 ${t.word.toFixed(2)} 倍`).join('；')}。`
  : '竖版组合和字标也是三个产品等高。'
// 白色标志对比度不到 3 的渐变色
const light = LIST.map(p => [p, p.tile.filter(c => contrast('#FFFFFF', c) < 3)]).filter(([, cs]) => cs.length)
const LIGHT_STOPS = light.length
  ? `${light.map(([p, cs]) => `${p.name} 渐变里的 ${cs.map(c => `\`${c}\`（${contrast('#FFFFFF', c)}）`).join('、')}`).join('，')}，白色标志在上面的对比度不到 3，不要把标志直接放在这些颜色上。`
  : ''
const values = {
  REPO, BASE,
  VERSION: JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version.split('.').slice(0, 2).join('.'),
  NAME_ROWS: LIST.map(p => `| ${p.name} | ${p.role}，${p.platform === 'web' ? `${p.platformName} ${p.url.replace('https://', '')}` : p.platformName} |`).join('\n'),
  PRODUCT_ROWS: LIST.map(p => `| ${p.name} | \`${p.slug}\` | ${p.role} | ${p.platform === 'web' ? `${p.platformName} ${p.url.replace('https://', '')}` : p.platformName} | ${p.tone} \`${p.tile[1]}\` |`).join('\n'),
  RATIO_ROWS: LIST.map(p => `| ${p.name} | ${ratio(std(p, 'lockup-horizontal-color'))} | ${ratio(std(p, 'lockup-horizontal-tile-color'))} | ${ratio(std(p, 'lockup-stacked-color'))} | ${ratio(std(p, 'wordmark-ink'))} |`).join('\n'),
  MARK_RATIO: ratio('family/mark/svg/mark-color.svg'), MICRO_RATIO: ratio('family/mark/svg/mark-micro-color.svg'), TALL_NOTE, LIGHT_STOPS,
  TONE_ROWS: LIST.map(p => `| ${p.name} | ${p.tone} | ${p.tile.join(' → ')} | ${p.flat} | ${contrast('#FFFFFF', p.flat)} |`).join('\n'),
  BLUE: C.blue[600], CYAN: C.cyan[500], INK: C.ink, PAGE: C.page, N50: C.neutral[50], CYAN_ON_WHITE: contrast(C.cyan[500], '#FFFFFF'),
}
const out = tpl
  .replace(/\{\{SVG ([a-z-]+)\}\}/g, (_, name) => svg(name))
  .replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => { if (!(k in values)) throw new Error(`模板里有没定义的占位符 ${m}`); return String(values[k]) })
if (out.includes('{{')) throw new Error('模板里还有没替换的占位符')
const desc = out.match(/^description: (.*)$/m)[1]
if (desc.length > 1024) throw new Error(`description 有 ${desc.length} 个字符，超过技能允许的 1024`)
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, out)
console.log(`logo rules done: ${out.split('\n').length} lines, ${checked} files checked`)
