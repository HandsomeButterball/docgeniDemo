# Wiki → Docgeni 同步说明

## 最优方式（回顾）

- **事实源**：Wiki 或知识库通过 **API / 定时导出** 提供结构化数据。
- **Mock 数据**：`scripts/wiki-mock-data.json` 与 **vitePressDemo** 仓库中同路径文件**内容一致**（同一份打平树；含 zh-cn / en-us 与英文镜像；修改时请两处同步或从一处复制）。
- **转换**：本仓库的 `scripts/wiki-sync.mjs` 将打平树形 JSON 按 `parent_id` 还原为目录，写入 **`docs/zh-cn/...`** 与 **`docs/en-us/...`**（默认 `--out docs`，与 Docgeni 多语言目录一致）。
- **构建**：`npm run build:docs` 由 Docgeni 读取 `docs/`，生成导航与静态资源。

## 模拟流程

1. 编辑或替换 `scripts/wiki-mock-data.json`（字段与脚本内校验一致）。
2. 执行：

```bash
npm run wiki:sync
```

3. 查看 `docs/zh-cn/`、`docs/en-us/` 下生成的 `.md`。
4. 执行 `npm run build:docs` 验证站点。

## 接入真实 Wiki

1. 在 CI 中增加一步：调用 Wiki HTTP API（或读导出文件），**写出与 `wiki-mock-data.json` 相同顶层结构**的 JSON（打平列表，用 `parent_id` / `parent_ids` 表达树）：

```json
{
  "fetchedAt": "ISO8601",
  "pages": [
    {
      "id": "稳定 ID",
      "parent_id": "父节点 id 或 null",
      "parent_ids": ["自根到父的 id 链"],
      "path": "节点短路径名（单段，用于拼文件名与路由）",
      "name": "展示标题（写入 front matter 的 title）",
      "order": 10,
      "description": "可选",
      "hidden": false,
      "bodyMarkdown": "Markdown 正文"
    }
  ]
}
```

树中需存在 **`path` 为 `zh-cn` 或 `en-us`** 的语言根节点（一般为文件夹，`hidden: true`）。自该节点以下，各层 `path` 依次拼接为磁盘路径 `docs/<locale>/<segment>/.../`；**有子页面的父文档**写入 `…/末段/index.md`，子文档在子目录下。front matter 里的 **`path`** 仅为当前页的 **Docgeni 路由末段**（与 Wiki 节点 `path` 单段一致），**不要**写从根拼起的全路径，否则会与目录路由重复。**`hidden: true` 的文件夹**若仍有可见子文档，会额外生成 `…/该文件夹 path/index.md`，`title` 用 Wiki 的 `name`，便于 Docgeni **顶层频道**显示中文（如「用户手册」）。

2. 将脚本指向该文件：

```bash
node scripts/wiki-sync.mjs --source /path/from/ci/wiki-pages.json --out docs --clean
```

3. **不要**把带密钥的导出提交到 Git；在 CI 用密钥拉取后写入临时 JSON 再 sync。

## Front matter 与 Docgeni

脚本会写入 Docgeni 支持的字段（`title` 来自 `name`，以及 `order`、`description`、`path` 路由等）。更多字段见 Docgeni 文档 [front matter](https://github.com/docgeni/docgeni/blob/main/docs/configuration/front-matter.md)。

## `--clean`

仅删除 **`<out>/zh-cn` 与 `<out>/en-us` 下所有 `.md`** 后再写入。请勿与手写文档混放在这两个目录；若需共存，可改用 `--out` 指向单独子目录且不用 `--clean`。
