# 2027-01-02：单独安装 `variant-references` 的实测

技能版本 1.12.0，安装源是工作区的本地副本，不是 GitHub。没有测试 Cursor。

## 安装后各 Agent 看到什么

| 安装方式 | 看到的技能 | 灵感库服务 |
|---|---|---|
| skills CLI 1.13.1，默认 | 文件夹 `variant-design`；Codex（0.153.4、0.180.0）列出 `variant-design` 和 `variant-references`，Claude Code 只列出 `variant-design` | 不自动接上；Codex 能读到依赖声明 |
| skills CLI，`--skill variant-references` | 只有 `variant-references`，文件夹里两个文件 | 同上 |
| Claude Code 2.1.354 插件 `variant-references` | 插件单独装上 | `claude mcp list` 显示已连接 |
| 两个 Claude Code 插件都装 | 两个插件都启用 | 只出现一次，已连接 |
| 把仓库作为 Codex 插件市场（0.153.4、0.180.0），装 `variant-design` 或 `variant-references` 插件 | 都只有 `variant-references` | 已接上 |

第二个插件起初以 `./skills/variant-references` 为来源。Claude Code 正常，但 Codex 只装上灵感库服务，没有技能，因为它只读插件里的 `skills/` 文件夹。改成以仓库根目录为来源、只列出这一个技能之后，两边都正常；代价是插件缓存里有整个仓库。

## 会不会被调用

Claude Code，Sonnet，只读权限，同样的 4 句找参考的话，每句 3 次（2 句英文是 README 里的定价页请求，1 句是它的中文，1 句问别人怎么处理空状态）。

- 只装小技能：12 次都调用。
- 完整技能，改说明之前：4 次调用，两句英文定价页请求 6 次都没有调用。
- 完整技能，说明里加上“真实的例子”之后：12 次都调用。原来的 12 句和 6 句无关的话各跑 1 次，结果仍是 11/12 和 0/6。

样本很小，只说明这几句话在这个模型上的表现。

## 顺带发现的问题

`npx skills add` 给 Claude Code 装的是链接。`reference-library.mjs`、`direction-card.mjs` 和 `reference-check.mjs` 通过链接运行时不做任何事，也不报错，因为入口判断没有先解析链接。已修正，`scripts/linked-install.test.mjs` 会通过链接运行每一个有命令行的脚本。

没有接上灵感库时，第一版小技能会凭记忆列出几个页面。现在的文字要求直接说明没有接上，并给出添加命令；改后跑了 1 次，结果符合。
