# Movk 技能库

[English](README.md)

从集合中选择技能，或指定名称安装。使用示例前先核对项目实际安装的版本。

```sh
npx skills add mhaibaraai/skills
npx skills add mhaibaraai/skills --skill movk-nuxt
```

<!-- catalog -->

| 技能 | 使用场景 | 参考版本 |
| --- | --- | --- |
| [movk-core](skills/movk-core/SKILL.md) | Movk Core · 工具函数与 Vue 组合式函数 | [1.5.0](https://github.com/mhaibaraai/movk-core/tree/82acad4f15bc77c7d9adef7862d6ff1461e671f0) |
| [movk-maplibre](skills/movk-maplibre/SKILL.md) | Movk MapLibre · 交互地图与图层 | [1.3.3](https://github.com/mhaibaraai/movk-maplibre/tree/513cb8bc73f935e5c6f310deb8f7460cbf5d1ff7) |
| [movk-nuxt](skills/movk-nuxt/SKILL.md) | Movk Nuxt · 表单、数据表格与接口集成 | [2.0.0-beta.3](https://github.com/mhaibaraai/movk-nuxt/tree/07e891da60ab7e40c34aba4d6f9d4edbc7f95a2f) |
| [movk-nuxt-docs](skills/movk-nuxt-docs/SKILL.md) | Movk Nuxt Docs · 站点搭建与内容编写 | [3.0.9](https://github.com/mhaibaraai/movk-nuxt-docs/tree/9bb664fde68df86fd1b69714568a149c6b0a45f7) |
| [movk-review-docs](skills/movk-review-docs/SKILL.md) | Movk Nuxt Docs · 文档质量审查 | [3.0.9](https://github.com/mhaibaraai/movk-nuxt-docs/tree/9bb664fde68df86fd1b69714568a149c6b0a45f7) |
| [movk-sigma](skills/movk-sigma/SKILL.md) | Movk Sigma · 知识图谱与布局 | [0.3.1](https://github.com/mhaibaraai/movk-sigmajs/tree/5f3c835c2e4191d6c475557197a801d50accb711) |

<!-- end -->

原有的 `create-docs` 和 `review-docs` 已分别更名为 `movk-nuxt-docs` 和 `movk-review-docs`。重新安装时请同步调整显式引用。

## 维护

使用 Node 22.18 或更高版本和仓库指定的 pnpm，先运行 `pnpm install --frozen-lockfile`。
只编辑 `skills/<名称>/`。将相关文档仓库放在本仓库旁边，运行 `pnpm generate` 刷新目录和各站的文件版本记录及加载脚本。核对两边的差异，再运行 `pnpm lint`、`pnpm typecheck` 和 `pnpm test`。

`pnpm sync` 将锁定的上游版本检出到 `sources/`。随后用 `pnpm drift` 检查上游最新提交影响的文件。核对变化后，一起调整示例、技能版本和 `sources.lock.json`。

文档站优先读取内容匹配的本地文件，否则按 Git 文件标识从公开仓库获取。先发布技能仓库，再发布文档站。文件缺失或校验失败会中止构建，生成的缓存不提交。

## 验证技能

- `pnpm inventory` 从相邻项目或锁定的源码生成索引。核对名称和 Core 树方法签名的差异，修正对应使用建议后再运行 `pnpm generate`。索引包含直接声明的组件属性和双向绑定。继承的属性和重载请核对已安装版本的类型。
- `pnpm examples` 检查中英文树方法示例和完整 Vue 示例。相邻项目需已安装依赖并生成文档站类型。局部模板片段仍需在具体应用里验证。
- `pnpm eval` 输出技能描述和不含答案的任务。逐条向模型提供目录和单条任务，按题目 ID 将选择结果记录为 JSON 对象，每个值为技能名数组，无匹配时用空数组。`pnpm eval answers.json` 统计完全匹配的题数，列出误选和漏选。比较不同版本时保持模型和采样参数一致。脚本不会自动向外发送请求。
