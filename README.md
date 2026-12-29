# Atlas — 运动科学知识库

Atlas 使用标准 Markdown 和 VitePress，独立发布到 [GitHub Pages](https://sphinxes0o0.github.io/atlas/)。技术文章见 [Notes](https://sphinxes0o0.github.io/notes/)。

## 阅读入口

- [首页](index.md) · [运动生理学](physiology/index.md) · [训练方法](training/index.md) · [来源摘要](sources/index.md)
- [研究资料目录](raw/github/relay-neuron/research/README.md)：浏览原始研究文档。
- [研究任务清单](raw/github/relay-neuron/RESEARCH_MASTER_LIST.md)：查看研究任务与完成情况。
- [Relay Neuron 介绍](raw/github/relay-neuron/README.md)。
- [维护指南](CLAUDE.md)。

## 目录与维护

各主题目录的 `index.md` 提供阅读入口，侧栏自动遍历 `.vitepress/topics.json` 登记的目录。`raw/` 是只读研究存档；`history/` 保存旧维护日志、工具、个人档案与测试样例。这些目录以及 `drafts/`、`scripts/` 和根目录维护文档均不发布到 Pages。仓库本身的可见性独立于站点。

使用 Node.js 22（至少 22.12）与 Python 3.10+：

```sh
npm ci
npm run docs:dev
npm run check:links
npm run docs:build
npm run check:dist
npm run docs:preview
```

在 GitHub 的 Settings → Pages 中选择 **GitHub Actions**。推送到 `main` 或手动触发 `Deploy Atlas` 时，工作流检查链接和构建边界，仅上传 `.vitepress/dist/`，站点路径为 `/atlas/`。

笔记用于学习，部分摘要尚未逐篇核对。涉及诊疗、补剂或伤后训练，请咨询专业人员。

## 仓库合并记录

2026-11-15 将 Relay Neuron 的 `main` 合入 Atlas，并以双父提交保留两边 `main` 可达的提交历史。原始资料沿用已有目录，避免重复副本；原仓库保持可访问。

- Atlas 合并前版本：`5611edbecf78d58a35cdf9d6ea02470a99729319`
- Relay Neuron 导入版本：`8374267146558e82b4177352f344fe8eb08d6ec4`

本次新增 45 个文件、更新 58 个文件，3,097 个相同文件保持原样。Atlas 已有的 5 个额外文件继续保留（4 个配套资源和 1 个导入测试样例）。已有知识库页面和摘要保留，后续可单独开展内容复核。

此次合并涵盖 `main` 分支的文件和提交历史；其他分支、Issues、Discussions 及仓库设置不属于本次文件合并范围。
