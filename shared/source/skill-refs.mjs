// 生成技能里的两份参考：文件索引（file-index.md）和颜色字体变量（tokens.md），并把《使用说明.md》拷进技能。
// 物料重新生成后运行：npm run index
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, C, PRODUCTS, contrast } from './brand.mjs'
import { TYPE, FONTS, RADIUS, SPACE, contrastTable } from './tokens.mjs'

const REF = path.join(ROOT, 'skills/bob-brand/references')
fs.mkdirSync(REF, { recursive: true })
const VAR = /(\d+(?:\.\d+)?|color|reverse|black|white|ink|light|dark)/
/** 把只差尺寸或颜色的文件名合成一条，例如 app-icon-{16,32,48}.png。 */
function group(names) {
  const map = new Map()
  for (const n of names) {
    const parts = n.split(VAR)
    const key = parts.map((p, i) => i % 2 ? '\0' : p).join('')
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(parts)
  }
  return [...map.values()].flatMap(rows => {
    if (rows.length === 1) return [rows[0].join('')]
    const slots = rows[0].map((_, i) => i % 2 ? [...new Set(rows.map(r => r[i]))] : null)
    if (slots.filter(Boolean).reduce((a, s) => a * s.length, 1) !== rows.length) return rows.map(r => r.join(''))
    return [rows[0].map((p, i) => i % 2 ? (slots[i].length > 1 ? `{${slots[i].join(',')}}` : slots[i][0]) : p).join('')]
  })
}
function tree(dir, rel = '') {
  const ents = fs.readdirSync(dir, { withFileTypes: true }).filter(e => !e.name.startsWith('.'))
  const files = ents.filter(e => e.isFile()).map(e => e.name).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  let out = files.length ? `- \`${rel || './'}\`：${group(files).map(n => `\`${n}\``).join('、')}\n` : ''
  for (const e of ents.filter(e => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) out += tree(path.join(dir, e.name), `${rel}${e.name}/`)
  return out
}
const count = dir => fs.readdirSync(dir, { withFileTypes: true, recursive: true }).filter(e => e.isFile() && !e.name.startsWith('.')).length
const kit = p => path.join(ROOT, 'products', p, '01-standard')
const LIST = Object.values(PRODUCTS)

fs.writeFileSync(path.join(REF, 'file-index.md'), `# 文件索引

由 \`shared/source/skill-refs.mjs\` 生成，不要手改。花括号表示同一个文件的多个尺寸或颜色，例如 \`app-icon-{16,32}.png\` 是两个文件。

路径规则：\`products/<产品>/<方案>/<下面的路径>\`。产品是 \`bob-api\`、\`bob-work\`、\`ai-helper\`；方案是 \`01-standard\`（标准版）或 \`02-simplified\`（简化版）。三个产品、两套方案的文件名完全相同，只有 \`dev/\` 里的平台替换包和 PDF 文件名里的产品名不同。

## 目录

- 仓库根目录
- 家族共用 \`family/\`
- 每个产品的方案文件夹（以 bob-work 的标准版为例）
- 各产品的平台替换包 \`dev/\`
- 每个产品的规范文件

## 仓库根目录

${tree(ROOT).split('\n')[0]}

## 家族共用 \`family/\`（${count(path.join(ROOT, 'family'))} 个文件）

${tree(path.join(ROOT, 'family'), 'family/')}
## 每个产品的方案文件夹（每套约 ${count(kit('bob-work'))} 个文件）

${tree(kit('bob-work')).split('\n').filter(l => !l.startsWith('- `dev/desktop-resources')).join('\n')}
## 各产品的平台替换包 \`dev/\`

${LIST.map(p => `### ${p.name}（${p.platformName}）\n\n${tree(path.join(kit(p.slug), 'dev'), 'dev/').split('\n').filter(l => l && !/^- `dev\/(tokens|react)\//.test(l)).join('\n')}\n`).join('\n')}
## 每个产品的规范文件

${LIST.map(p => `- \`products/${p.slug}/\`：\`${p.file}-品牌视觉规范.html\`（20 页）、\`overview.png\`、\`README.md\`、\`guidelines/${p.file}-品牌视觉规范.pdf\`、\`guidelines/pages/page-{01…20}.png\``).join('\n')}
`)

const hexRow = o => Object.entries(o).map(([k, v]) => `\`${k}\` ${v}`).join(' · ')
fs.writeFileSync(path.join(REF, 'tokens.md'), `# 颜色、字体和设计变量

由 \`shared/source/skill-refs.mjs\` 生成，不要手改。每个产品的 CSS 变量、JSON 和 Tailwind 预设在 \`products/<产品>/<方案>/dev/tokens/\`。

## 产品底色

| 产品 | 底色 | 标准版渐变（135°） | 简化版纯色 | 标准版光标 | 白色在纯色上的对比度 |
|---|---|---|---|---|---|
${LIST.map(p => `| ${p.name} | ${p.tone} | ${p.tile.join(' → ')} | ${p.flat} | ${p.cursor.join(' → ')} | ${contrast('#FFFFFF', p.flat)} |`).join('\n')}

底色只用在图标瓷砖、带图标的组合和分享图上。不带底色的标志永远是 Bob 蓝 ${C.blue[600]}（标准版的光标是 ${C.cyan[500]}）、黑或白。

## 品牌色

- Bob 蓝：${hexRow(C.blue)}
- 光标青：${hexRow(C.cyan)}
- 中性灰：${hexRow(C.neutral)}
- 墨色 ${C.ink} · 深色底 ${C.page} · 成功 ${C.success} · 提醒 ${C.warn} · 错误 ${C.error}（深色 ${C.errorDark}）· 完成 ${C.done}（深色 ${C.doneDark}）

界面以黑白灰为主。Bob 蓝 600 用在品牌、链接、焦点和主要按钮上。光标青只出现在标志的光标里，以及深色底上的少量强调。

## 对比度

| 组合 | 对比度 |
|---|---|
${contrastTable().map(r => `| ${r.name} | ${r.ratio} |`).join('\n')}

4.5 以上可以做正文；3 以上只做 24px 以上的标题或图形；更低的只能做装饰。

## 字体

- 品牌字体：Montserrat 300 / 400 / 500（\`shared/fonts/\`，SIL OFL 授权）。字标是 Montserrat Medium 转曲，不要用字体重新打字。
- 界面字体：\`${FONTS.ui}\`
- 等宽字体：\`${FONTS.mono}\`

| 样式 | 字体 | 字号 / 行高 | 字重 | 用途 |
|---|---|---|---|---|
${TYPE.map(t => `| ${t.name} | ${{ brand: 'Montserrat', ui: '界面', mono: '等宽' }[t.family]} | ${t.size} / ${t.line} | ${t.weight} | ${t.use} |`).join('\n')}

## 圆角、间距、图标、动效

- 圆角（px）：${Object.entries(RADIUS).map(([k, v]) => `${k} ${v}`).join(' · ')}
- 间距（px，4 的倍数）：${SPACE.join(' · ')}
- 线条图标：24 格，线宽 1.75，圆头圆角，四周留 2–3 的空白
- 动效：缓动 cubic-bezier(0.4, 0, 0.2, 1)；光标闪烁 1.06 秒一个周期、硬切，只在「正在工作」时出现

## CSS 变量

\`tokens.css\` 里的变量以 \`--bw-\` 开头：\`--bw-brand\`、\`--bw-product\`（本产品底色）、\`--bw-bg\`、\`--bw-text\`、\`--bw-text-muted\`、\`--bw-border\`、\`--bw-link\`、\`--bw-focus\`、\`--bw-blue-600\`、\`--bw-cyan-500\`、\`--bw-radius-md\`、\`--bw-space-4\` 等，自带深色模式（\`[data-theme="dark"]\` 或系统设置）。三个产品一起用时再引入 \`family/tokens/family.css\`（\`--bob-api-flat\`、\`--bob-work-tile\` 等）。
`)
const usage = path.join(ROOT, '使用说明.md')
if (fs.existsSync(usage)) fs.copyFileSync(usage, path.join(REF, 'usage.md'))
console.log('skill refs done')
