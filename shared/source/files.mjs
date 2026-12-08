// 文件清单用的小工具：合并只差尺寸或颜色的文件名、读 PNG 尺寸、统计文件夹。
import fs from 'node:fs'
import path from 'node:path'

const VAR = /(\d+(?:\.\d+)?|color|reverse|black|white|ink|light|dark)/
/** 把只差尺寸或颜色的文件名合成一条，例如 app-icon-{16,32,48}.png。 */
export function group(names) {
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
export const sorted = names => [...names].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
/** 文件夹里的全部文件（相对路径），不含隐藏文件。 */
export function walk(dir, rel = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).filter(e => !e.name.startsWith('.')).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name), `${rel}${e.name}/`) : [`${rel}${e.name}`])
}
/** PNG 的宽高（读文件头，不解码）。 */
export function pngSize(file) {
  const b = Buffer.alloc(24)
  const fd = fs.openSync(file, 'r')
  fs.readSync(fd, b, 0, 24, 0)
  fs.closeSync(fd)
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }
}
