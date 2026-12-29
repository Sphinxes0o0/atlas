# Atlas 维护指南

Atlas 是独立的运动科学 Markdown 站点。仓库根目录即 VitePress 源目录。技术文章链接到 [Notes](https://sphinxes0o0.github.io/notes/)，两站独立构建、发布。

## 内容与来源

1. 在 `raw/github/relay-neuron/` 只读查阅原始资料。保留原始研究、附件和历史记录；不要向 `public/` 复制它们。
2. 在 `sources/` 整理可公开的研究摘要，注明研究时间、人群、适用范围和局限。保留 `type: source`、`source-type`、`title`、`created`、`path` 和 `summary` 等 YAML 字段。同步更新[来源索引](sources/index.md)。
3. 在主题目录下添加或修订 `<slug>.md`，采用小写短横线文件名、单一一级标题，保留 `type: entity`、`tags`、`created`、`updated` 和 `sources` 等元数据。正文用相对 Markdown 链接引用摘要和相关概念，例如从训练页链接到 `../physiology/vo2max.md`。不要把个案、关联性研究写成处方。
4. 更新主题 `index.md`。侧栏按 `.vitepress/topics.json` 递归生成，标题取自一级标题；新增目录或文件后重启开发服务器。新增主题时同步更新首页。

## 工具与检查

```sh
python3 scripts/atlas_coverage.py
python3 scripts/ingest_relay_neuron.py --dry-run --batch raw/github/relay-neuron/research/biomechanics/
npm ci
npm run check:links
npm run docs:build
npm run check:dist
```

覆盖率按路径估算，不能表明原文均已复核。导入工具默认预览，`--write` 将含原始正文的草稿写入忽略目录 `drafts/`。请人工筛选、核实并改写为摘要后再加入 `sources/`。`history/` 仅供追溯，旧脚本已停用。仓库可见的文件即使未发布到 Pages，也可能通过 GitHub 访问。

使用 Node 22 与 Python 3.10+。发布前检查 `.vitepress/dist/`，确保没有个人档案、测试样例、草稿或原始资料页面。部署由 `.github/workflows/deploy.yml` 独立完成。
