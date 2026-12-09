# 给 AI 的说明

这个仓库是 Bob 品牌家族（Bob API、Bob Work、Bob AI Helper）的视觉物料。

- 使用物料前先读 `skills/bob-brand/SKILL.md`，它说明了怎么选产品、方案、颜色版本和文件。
- 所有物料由 `shared/source/` 里的脚本生成。不要手改 `products/` 和 `family/` 里的文件，改脚本后运行 `npm run build`。
- 产品的名字、底色和文案在 `shared/source/brand.mjs` 的 `PRODUCTS` 里。
- 根目录的《物料说明.html》和《Bob-品牌家族视觉设计.pptx》也是生成的（`build-catalog.mjs`、`build-deck.mjs`），同样不要手改。
- 给外部 AI 的单文件 Logo 规则是 `skills/bob-logo-rules/SKILL.md`，由 `shared/source/logo-rules.template.md` 生成。要改规则就改模板，再运行 `npm run rules`。
