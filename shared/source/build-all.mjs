// 依次生成三个产品的全部物料，再生成家族级物料、技能里的文件索引、给外部 AI 的 Logo 使用规则、《物料说明.html》和视觉设计 PPT。
// 运行：npm run build（需要 macOS 的 iconutil 和本机的 Google Chrome）。只生成某个产品：npm run build -- bob-api
import { execFileSync } from 'node:child_process'
import path from 'node:path'

const here = import.meta.dirname
const only = process.argv.slice(2)
const run = (script, env = {}) => execFileSync(process.execPath, [path.join(here, script)], { stdio: 'inherit', env: { ...process.env, ...env } })
for (const product of only.length ? only : ['bob-api', 'bob-work', 'ai-helper']) {
  run('build.mjs', { BOB_PRODUCT: product })
  run('build-pages.mjs', { BOB_PRODUCT: product })
}
run('build-family.mjs')
run('skill-refs.mjs')
run('build-logo-rules.mjs')
run('build-catalog.mjs')
run('build-deck.mjs')
