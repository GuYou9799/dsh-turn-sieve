# dsh-turn-sieve · 回合筛

[![CI](https://github.com/GuYou9799/dsh-turn-sieve/actions/workflows/ci.yml/badge.svg)](https://github.com/GuYou9799/dsh-turn-sieve/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/dsh-turn-sieve.svg)](https://www.npmjs.com/package/dsh-turn-sieve)
[![npm downloads](https://img.shields.io/npm/dm/dsh-turn-sieve.svg)](https://www.npmjs.com/package/dsh-turn-sieve)
[![npm total downloads](https://img.shields.io/npm/dt/dsh-turn-sieve.svg)](https://www.npmjs.com/package/dsh-turn-sieve)
[![GitHub stars](https://img.shields.io/github/stars/GuYou9799/dsh-turn-sieve.svg)](https://github.com/GuYou9799/dsh-turn-sieve)
[![GitHub release](https://img.shields.io/github/v/release/GuYou9799/dsh-turn-sieve.svg)](https://github.com/GuYou9799/dsh-turn-sieve/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![DSH 0.3.0-rc.4](https://img.shields.io/badge/DSH-0.3.0--rc.4-4c8dff.svg)
![Node >= 24.9.0](https://img.shields.io/badge/node-%E2%89%A524.9.0-339933.svg)
[![dshmarket](https://img.shields.io/badge/dshmarket-listed-8b5cf6.svg)](https://dshmarket.com)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/GuYou9799/dsh-turn-sieve/issues)

> 不用新开会话，也能把一段对话里不再有价值的问答或单条消息从后续上下文中筛掉，并且可以撤销上一次删除。

DSH 的会话日志是只追加的：一旦聊长了，早期的寒暄、走错方向的尝试、重复的排错过程就会一直占着上下文。`dsh-turn-sieve` 在会话右上角的工具区加了一个「回合筛」入口，把当前会话按**整段问答**或**单条消息**列出来，你可以勾掉不需要的部分，让它们不再进入后续请求。

从 0.6.0 开始，**对话里的每一行都能筛除**，而且全程不弹任何窗口：

- 助手回复：鼠标移到回复上，右侧操作条会出现「筛除」；
- 你自己的发言：鼠标移到这条消息上，气泡**左侧**会浮现「筛除」；
- 点一下「筛除」，这一段立刻在原位被选中——背景加深、首尾 18px 圆角、柔和阴影；
- 同一位置出现 **✓（确认删除）**、**✕（取消）**，以及范围切换「整段 / 提问 / 回复 / 仅本条」；
- 切换范围时高亮会立刻跟着变，确认前就能看清到底会删掉哪几段；
- 点 ✓ 之后这段内容**直接从对话里消失**（前端隐藏对应聊天节点），同时不再进入后续上下文；需要时在「回合筛」主面板点一次撤销即可恢复。

> ✓ 的含义是「确认、选中、正确」，✕ 才是取消——这是 0.5.1 特意修正的交互。


## 安装

在 DSH Web 的插件页点击「添加插件」，输入：

```text
dsh-turn-sieve
```

或者使用命令行：

```bash
dsh plugin add dsh-turn-sieve
```

安装后无需重启，打开任意会话即可在右上角看到漏斗图标和「回合筛」。

## 使用

1. 打开一个已经聊了多轮的会话。
2. 点击右上角的 **回合筛**。面板使用宿主原生外观：无背景模糊、无循环动画，浅色与深色主题自动跟随。
3. 选择模式：
   - **按整段**：一次提问及其后续全部回复、工具调用作为一个整体；
   - **按单条消息**：逐条勾选，适合只丢掉某一段冗长回复或某次工具输出。
4. 在列表上方的搜索框里输入关键词，可以快速缩小范围；勾选后，列表上方会固定显示「将要删除的内容」，它对应会话里的原始提问和回复，方便在确认前再核对一次。
5. 勾选不再需要的内容（可以多选，也可以全选可移除项）。
6. 点击「移除所选对话 / 消息」，再点一次确认。
7. 如果点错了，点击「撤销上一次删除」，再确认一次即可恢复最近一次删除的内容。

### 直接在对话里筛除（推荐）

不想打开长列表时，直接在对话里操作即可——**每一行都可以**：

- **助手回复**：鼠标移到回复上，右侧操作条出现「筛除」；
- **你自己的发言**：鼠标移到这条消息上，气泡左侧浮现「筛除」；
- **不弹出任何窗口**：点击后这段对话在原位直接被选中——背景加深、首尾边角变成 18px 圆角并带柔和阴影（不再有那条黑色竖线）；
- 选中的默认范围：从助手回复进入时是「整段问答」，从自己的发言进入时是「提问」；如果某个范围受保护，会自动退到可用的范围；
- 范围切换有四种，按这段对话的实际构成自动出现：
  - **整段**：这次提问 + 智能体的全部回复与工具调用；
  - **提问**：只删我在这段里的发言，保留智能体的回复；
  - **回复**：只删智能体在这段里的回复与工具调用，保留我的提问；
  - **仅本条**：只删当前这一条消息（当「回复」包含多条消息时才出现）；
- 切换范围时，被高亮的内容会立即跟着变，所以确认前就能看清到底会删掉哪几段；
- 点 **✓** 删除：这段内容会**立刻从对话里消失**（前端隐藏对应的聊天节点），同时从后续上下文中移除；
- 点 **✕** 取消选中，一切恢复原样；
- 删除后仍可在「回合筛」主面板点「撤销上一次删除」，内容会立刻重新出现在原来的位置。

#### 已停止 / 处理失败的回合同样可以删

只要智能体**当前没有在运行**，最新一段问答就不再被锁住——被手动停止、超时或处理失败的回合可以直接筛除。只有在智能体仍在执行时，最新一段才会显示为「进行中」并禁止删除，避免破坏正在写入的上下文。

#### 回合内的提示卡片也能筛除

「已停止」「本轮运行失败」「已重试模型请求」「已达长度上限」「上下文压缩」「命令」等提示卡片，鼠标移上去后卡片右上角会出现「筛除」，点一下再用 **✓** 确认即可隐藏，**✕** 取消。筛除整段问答时，这一轮的提示卡片会跟着一起消失，不会留下误导下一轮的残影。

需要说明的是：这些提示**不属于模型上下文**——DSH 的 surface 只包含 `system/message`、`developer/message`、`user/message`、`assistant/message`、`tool/result` 五类事件，提示卡片只是界面上的状态渲染，不会误导模型，但会干扰阅读。因此隐藏它们是纯前端行为，按会话记录在浏览器本地（`localStorage` 键 `dts-notices:<sessionId>`），主面板底部的「恢复提示 (N)」可以一键全部找回。

列表里每一行会显示（并可随时核对）：

- 这段对话或这条消息的开头；
- 第几轮、包含多少条消息（整段模式）；
- 大约占用多少 tokens；
- 工具调用数量；
- 是否属于运行时注入；
- 受保护的原因（如果有）。

移除后，这些内容不会再进入后续模型上下文。对话列与列表会立刻收起它们；筛除标记本身要等到这个对话的下一个步骤开始时才写进日志（DSH 的格式 v4 要求每一行都带上当时真正打开的 turn/step，插在别处会让整个会话在下次加载时报损坏），从那一刻起模型上下文就变短了。如果这个对话之后再没有新的步骤，标记不会写入，重新加载后这些内容会重新出现——再筛除一次即可。

## 两种模式

### 按整段

- 从每一条**真实用户输入**开始新的一段，把这次提问引发的所有助手回复和工具调用都收在同一段里；
- 系统提示与会话初始上下文受保护；
- **最新一段只在智能体仍在运行时受保护**：已停止、处理失败或已经结束的回合都可以正常删除；
- 适合清理“整段走错方向”的尝试或大段排错过程。

### 按单条消息

- 一条消息一个可选单元；
- 含 tool-call 的 assistant 消息会和它后续的 tool-result 一起删除，不会留下悬空的工具调用历史；
- 只保护 surface 节点 0 的 system/developer 上下文，**不保护最近一轮**——因为这一模式的目的就是删掉某一条不想要的回复；
- 适合只丢掉一条特别长的工具输出、一次重复回答或一段无关寒暄。

## 撤销

- 只保留**最近一次**删除的撤销记录；
- 撤销会把原始消息重新追加到会话日志，并解除对应区间的前端隐藏。助手回复、工具调用会**在原位**恢复；用户提问因为消息 id 会重新生成，会显示在对话末尾，但它能重新进入后续上下文；
- 撤销记录保存在 Host 进程内存中，DSH 重启后不可用；
- 助手正在回复时不能撤销，等本轮结束后再试。

## 安全边界

- **不会删除原始日志。** 插件只向 Session 追加一个空的 `system/message` 事件，并用 `replace` surface 操作覆盖选中的区间。原始事件仍完整保留在会话日志里，可用于导出或审计。
- **“从对话中消失”是前端视觉清除。** 被筛除的区间由 Host 计算出对应的聊天节点集合（`GET /api/dsh-turn-sieve/hidden`），客户端把这些节点隐藏；刷新页面、重新加载会话或 DSH 重启后，隐藏状态都会从日志里的删除标记自动重建，不需要额外开关。
- **系统提示与会话初始上下文受保护。** 包含 surface 节点 0 的 system/developer 上下文不会被移除。
- **整段模式只在运行中保护最新一轮。** 单条模式允许删最近的内容，但工具调用与其结果始终成组处理。
- **助手回复期间不可操作。** 当前回合没有结束时，插件会拒绝修改，等本轮结束后再试。
- **不拆散工具调用。** assistant 的 tool-call 与对应 tool-result 会被当作一个整体，避免产生不完整的工具调用历史。
- **撤销只有一层。** 且撤销记录保存在内存中，Host 重启后会丢失。
- **提示卡片的隐藏是本机视图状态。** 它们本来就不在模型上下文里，隐藏记录按会话保存在浏览器 `localStorage`，换浏览器或清除站点数据后会重新显示；主面板底部可随时「恢复提示」。
- **写入失败会被如实报告。** 如果 DSH 拒绝了筛除标记（例如会话正在写入），插件会返回自己的错误说明而不是把底层校验器的内部文本抛给你，并且不会留下半删除状态。

## 和上下文压缩插件的关系

`dsh-turn-sieve` 不是自动压缩：

- 压缩插件（如 `dsh-compaction-basic`、`billion-context`）在上下文接近上限时自动把旧内容总结成 checkpoint；
- 回合筛是**手动、可挑选**的：由你决定哪几段问答或哪几条消息不再重要，然后直接把它们从未来上下文中移除，不生成摘要，也不额外消耗一次总结请求。

两者可以同时安装。

## 工作原理

DSH 的 `Session` 有一个「surface」概念：日志保存全部事件，surface 决定哪些事件会投影成模型消息。`dsh-turn-sieve` 做的事是：

1. 读取 `session.surface.nodes`，按 surface 顺序扫描事件：
   - 整段模式：每遇到一条**真实用户输入**就开启一段新的问答；DSH 在每一步注入的运行时上下文（`source.kind === 'runtime-context'`，以及旧会话里的 `Time sampled...`、`Current runtime context.`、`<system-reminder>`、`<hindsight_pages>` 等）虽然也以 `user/message` 记录，但会并入当前问答，不会把一段问答拆散。开头的 system/developer 上下文单独成组并受保护。
   - 单条模式：一条事件一个单元；assistant 消息中的 tool-call 会等待后续匹配的 tool-result 并合并成一个原子单元；此前删除留下的空 system 标记会被隐藏。
2. 对每个单元生成预览、消息数量、工具调用数和 token 估算。
3. 用户勾选后，为每个选中区间追加：

```js
session.append('system/message', {
  turn,                    // ≥ 1：format v4 要求 turn 为正数
  step: index + 1,         // ≥ 1：format v4 要求 step 为正数
  message: { id, role: 'system', source: { kind: 'system-prompt' }, content: [] },
}, {
  surfaceOp: { op: 'replace', startSeq, endSeq },
  sourceEventSeqs: shadowedSeqs,
});
```

空内容的 system message 不会投影成模型消息，因此整段区间从 `deriveMessages()` 中消失；日志本身没有被修改。

4. 删除前把被覆盖的原始事件复制到内存的撤销槽；撤销时以 `surfaceOp: 'append'` 把它们重新追加到末尾，并写入一个 `turn-sieve-restored-…-r<startSeq>-<endSeq>` 标记。
5. 每个删除标记的消息 id 里编码了被覆盖的区间（`turn-sieve-<stamp>-<index>-r<startSeq>-<endSeq>[-t<turns>][-n<noticeTurns>]`）。`hiddenState(session)` 扫描会话事件即可还原“哪些区间被筛掉了”：把区间内每条事件映射成聊天节点 key（`13:input-message<消息 id>`、`14:assistant-step<turn>:<step>`、`9:tool-call<callId>`、`16:developer-message<消息 id>`），再加上整段模式里完整包含在该区间内的轮次号。客户端拿到 `{ keys, turns, noticeTurns, ranges }` 后隐藏对应 DOM 节点（`turns` 收起整轮，`noticeTurns` 只收起这些轮次里的提示卡片），并在轮次容器内所有子节点都被隐藏时一并收起容器；一个 `MutationObserver` 负责在翻页、重新挂载后重新应用。

> 注意：替换会让该区间之后的 KV 缓存前缀失效。下一轮请求的输入会明显变小，但首 token 延迟可能略有变化，这是 surface 替换的正常代价。

## Agent 工具

插件同时注册了 `turn_sieve` 工具，助手可以在你明确要求时列出、移除或撤销：

- `action: "list"`：返回当前会话的单元列表、受保护标记和 token 估算；`mode` 可选 `group` / `message`；
- `action: "prune"`：传入 `mode` 和 `ranges: [{ startSeq, endSeq }]` 执行移除；
- `action: "undo"`：恢复最近一次删除。

工具和界面共用同一套 Host 逻辑，行为一致。删除操作仍然只作用于当前会话。

## 外观与特效

- **特效暂时关闭**：由于作者自身的问题，特效部分暂时关闭，打磨成熟后再考虑推出；有想法的朋友欢迎私信邮箱。
- **只用宿主原生表面**：面板直接使用 DSW 变量（遮罩 `--dsw-alias-bg-mask-1`、面板底色 `--dsw-alias-bg-overlay`、描边 `--dsw-alias-border-l2`），浅色与深色主题自动跟随。没有背景模糊、没有装饰高光、没有循环动画，静置时每帧的合成成本为零。
- **一次性动效**：所有动画只播放一次，且只改 `opacity` / `transform`（走合成器）。「按整段 / 按单条消息」切换时先用上一次的数据立即渲染、后台再静默刷新，不出现“清空 → 加载中 → 重新填充”的闪烁。
- **长列表流畅度**：每一行都带 `content-visibility:auto` 与 `contain-intrinsic-size`，1300+ 条消息也只渲染视口内的行。
- 系统设置了 `prefers-reduced-motion: reduce` 时，动画时长压到 `.01ms`，只保留静态外观。
- **选中高亮直接画在被选中的对话上**：不生成额外的绝对定位幕层——它量不准、会随滚动脱离选区，还会溢出到对话列以外——而是给每个被选中的聊天节点换上自己的圆角底色（`border-radius:18px`，`currentColor` 混出的半透明填充）与一层内收的柔和投影。


## 限制

- 只支持当前在 Host 中处于活动状态的会话；已归档或未加载的会话请先打开。
- 助手回复的「筛除」出现在该回复的操作条里（正在进行的回合结束后才出现）；你自己的发言上的「筛除」在鼠标移到该消息时从气泡左侧浮现。
- “从对话中消失”是前端视觉清除：原始日志仍然保留，导出会话或在别的设备上打开仍会看到完整内容。
- 隐藏状态按会话推导，多个浏览器标签页各自应用；另一个标签页需要刷新后才会同步隐藏效果。
- 撤销只有最近一次，且只保存在内存里；重启后无法撤销更早的操作（已隐藏的内容仍会保持隐藏）。
- token 数来自 `tokenMeter` 的估算，界面上显示为“约”，用于比较相对大小。
- 需要 DSH `>= 0.3.0-rc.4`，已在 `0.3.0-rc.4` 上验证（本插件 Node.js `>= 24.9.0`）。

## 故障排查：更新其他插件时报 release-age 错误

在「插件管理」里更新任意插件时安装直接失败、日志出现 `ERR_PNPM_RESOLUTION_POLICY_VIOLATIONS_UNHANDLED` 或「1 个包违规」，通常是 DSH 的供应链策略拦截，不是本插件造成的：

- DSH 用 pnpm 安装插件，并启用 `minimumReleaseAge`（观察期，默认约 24 小时）：发布时间不满观察期的版本不允许自动安装。
- pnpm 11 在改动 lockfile 之前会校验**整份** lockfile，只要 profile 里**任何一个**包还在观察期内，整个安装就会中止——哪怕你要更新的是另一个插件。
- 本插件在 profile 里是 `link:` 依赖（指向本地目录），pnpm 不会去 registry 解析它，所以它不可能是那个违规包。

定位是哪一个包：

```bash
node scripts/check-release-age.mjs
```

脚本读取 profile 的依赖、查询 npm 上的发布时间，列出仍在观察期且未被豁免的包，并直接给出要追加的行。

修复：把脚本给出的行加进 `~/.dsh/profiles/desktop/pnpm-workspace.yaml` 的 `minimumReleaseAgeExclude`：

```yaml
minimumReleaseAgeExclude:
  - some-package@1.2.3
```

或者只对这一次安装绕过观察期：给 pnpm 命令加上 `--config.minimum-release-age=0`。观察期结束后这些行可以删掉。

## 故障排查：某个会话打不开（`does not match an open turn and step`）

如果 DSH 打开某个会话时报 `stored session … is corrupt: SessionFormatError: system/message does not match an open turn and step`，那是 1.1.0 及更早版本在回合之外写入筛除标记留下的，1.2.0 起不会再产生这种行。已有日志可以就地检查和修复：

```bash
node scripts/audit-session.mjs "C:/Users/<你>/.dsh/sessions/<项目>/<会话 id>/session.v4.jsonl.zstd"
```

它逐帧解压日志、按加载器的规则核对每一行的 turn/step，列出违规行，并给出「丢掉这些行之后」的检查结果。确认违规行确实只是末尾的筛除标记后，加 `--fix` 修复：

```bash
node scripts/audit-session.mjs "<日志路径>" --fix
```

`--fix` 先备份成 `<日志路径>.bak`，再截掉包含违规行的尾部帧（标记总是写在最后），修完自动再审计一遍。如果违规行不在尾部、或者第一帧就已违规，脚本会拒绝修改，请改用备份恢复。

## 更新记录

- **1.4.3**：适配 DeepSeek Harness `0.3.0-rc.4`。核对了 rc.4 的会话 surface、`system/message` 的 turn/step 校验、排队筛除与撤销写入、token 计量和 Web 路由，并在隔离的 rc.4 Host 中实际启动、加载客户端与运行 6 项会话回归，全部通过；插件调用宿主的方式无需改动，行为与 1.4.2 一致。此版把宿主引擎下限更新到 rc.4，README 改为中文正文后直接接英文正文的双语版，并同步精简 GitHub About 与市场描述。
- **1.4.2**：README 的收尾拆成「作者的话」与「反馈」两节——前者只讲作者的处境，后者只放联系方式与合作邀请。npm 页面展示的是打进包里的那份 README，所以这次的文档调整需要一次发布才能同步过去。运行时行为与 1.4.1 完全一致。
- **1.4.1**：两处改动。① 移除面板标题栏的「特效」开关及其全部效果——磨砂玻璃、静态高光、入场动画与根属性 `data-dts-effects` 一并删除，面板从此只有一种外观：宿主原生表面，浅色深色自动跟随。旧的偏好键（`dts-effects`、`dts-glass`、`dts-motion`）会在首次运行时清掉，不会留下无人能关掉的样式。② 标题栏新增「☆ 点个Star」按钮，点击在新标签页打开仓库。它永远不会显示「已Star」：GitHub 没有免登录的接口能判断某个访客是否点过 Star，本地记个标记只是把猜测当成事实，而这个按钮最不该做的事就是替用户宣称他做过什么。
- **1.4.0**：修掉两个真问题。① 筛除范围判断错了：DSH 把每一段注入的上下文（时间提示、插件上下文、技能目录、模型切换、压缩检查点等）都记成 `user/message`，而插件只认得其中 `runtime-context` 一种，其余都被当成"用户说的话"，于是各自的 kind 都开了一轮新对话。结果是真实提问被切成孤立的一组、在回复到来之前就结束：选「整段」实际只筛掉了提问，回复留在原地，选「提问」也选不中它。现在按 `source.kind` 白名单认全八种注入来源，实测同一个会话的分组从 181 组回到 57 组，提问与回复重新落在同一组里。② 预览的阴影盖不住区域：原来靠给每一行单独染底色，而 DSH 的行是透明条带、气泡不透明、行间还有间隙，折叠的"过程组"根节点更是只有 `data-chat-group-key`、没有 `data-chat-node-key`，那块永远染不上。现在改为在对话滚动容器内部画一层区域，按连续行合并成圆角块、整块覆盖被选中的过程组；并且它用的是滚动容器自己的坐标系，滚轮上下滚动时阴影跟着内容走，不会再向上飘。回归测试新增"注入上下文不会拆散一轮对话"与滚动不漂移的几何断言，共 27 项宿主端 + 13 项文档 + 客户端装配全部通过。
- **1.3.2**：适配并验证 DeepSeek Harness `0.2.2-rc.5`。逐包比对 rc.3 与 rc.5 后确认本插件用到的宿主接口全部未变，因此这一版没有代码改动：`dsh-client-ui-chat` 的 25 个 `data-chat-*` / `data-turn-*` DOM 属性与动作行、`dsh-client-ui-conversation` 的节点 key 公式 `conversationContextKey`（仍是 `${kind.length}:${kind}${id}`）与 32 个插槽 id、`dsh-session` 的全部 31 个文件、`dsh-token-meter`、`dsh-host-webserver` 的 `ctx.webServer.register` 路由契约（只有 `package.json` 变化）、`dsh-session-persistence-jsonl` 的 `requireStep` 校验与 `system/message` 的 turn/step 检查全部一致。rc.4 唯一的行为变化是把 web 搜索的提供方交给 `dsh-web` 按模型路由决定，与本插件无关；rc.3 与 rc.5 之间持久化 worker 的错误码表新增了 `CONTENT_REFUSED`（DeepSeek 拒答），本插件从不按错误码分类，被拒答的回合照常由宿主渲染成提示卡片、也照常可以筛除。运行时行为与 1.3.1 完全一致。
- **1.3.1**：修掉一处会被插件市场误读的字符串。客户端构建戳原来写成四段数字 `1.3.1.0`（挂在 `document.documentElement.dataset.dtsBuild` 上，供排查旧 bundle 用），市场的信任扫描器把它当成了 IPv4 字面量，于是给本插件挂了一条「uses literal IP 1.3.1.0 for network access」的红线提示。现在改成 `1.3.1+b0`：排查方式不变，运行时行为与 1.3.0 完全一致。
- **1.3.0**：修掉「筛除」按钮的一组问题。① 后出现的消息和对话中途才出现的提示卡片（例如「本轮运行失败」）根本没有按钮：负责刷新的 MutationObserver 回调里引用了两个早已删掉的标识符，回调在第一个 DOM 变化上就抛异常，于是挂载之后再也不刷新——挂载时已经在的消息有按钮，之后渲染的没有。现在回调改用真实判断（忽略插件自己写入的 dts- 元素），新消息、新卡片与整段对话重绘都会补上按钮。② 按钮压住正文：按钮原来浮在气泡角上，长消息铺满整行时正好落在文字上。现在改成气泡正下方独立的一行（与 DSH 自己回合末尾动作行同一套做法：常驻 22px 高度、悬停才显形），它占自己的空间，永远不会盖住正文。③ 提示卡片上的「筛除」不再是常驻小图标：改成与气泡下方同款的胶囊（22px 高、圆角、细边框、双层阴影），默认完全透明且不接收鼠标事件，鼠标移到它所属的那张卡片上才淡入，移开即消失；进入确认或正在请求时保持可见。工具栏内部原有的那个「筛除」不做任何改动。④ 修掉「同一条消息上叠着一摞一模一样的按钮」：客户端模块热更新后旧实例的按钮残留在 DOM 里，最多叠到 8 个；现在每个按钮带实例归属标记，新实例创建时清掉别人的残留。⑤ 修掉「鼠标移上去按钮反而消失」：按钮盒子原来整个落在气泡外，中间隔着不可命中的外边距，指针越过时行悬停先失效；现在盒子上沿与气泡重叠 8px，悬停不会中断，点击稳定。⑥ 助手回合末尾的动作行与下一条用户消息原来只隔 4px，看起来像被遮住；现在动作行加 16px 底边距（只动外边距，不改宿主盒子）。另外撤销了上一轮实验性的「给对话容器加 44px 内边距」改动——最后一条消息本来就不需要「筛除」按钮，不该为此改动输入面板与对话的间距。回归测试 24 项宿主端 + 13 项文档 + 客户端装配全部通过。
- **1.2.0**：修复一个会让整个会话打不开的严重 bug。1.1.0 及更早版本把筛除标记直接追加在日志末尾，还给它编了一对 `turn: 1 / step: 1` 的坐标；DSH 的格式 v4 在加载时要求每个 `system/message` 行携带的 turn/step 与当时真正打开的一致，于是只要在回合之外（比如回复结束之后）筛除过一次，这个会话下次打开就会报 `SessionFormatError: system/message does not match an open turn and step`，整段对话都打不开。现在筛除与撤销都改为排队：标记只在这个对话真正进入下一个步骤时、用该步骤自己的 turn/step 写入，不可能再写出非法行，而界面上的收起、提示与撤销依然是即时的。同时修复：一次筛除多段时所有标记共用同一个打开中的步骤；写入失败时对话视图不会停留在隐藏状态，面板直接给出原因；撤销尚未落盘的筛除会直接取消队列（`cancelled: true`），不留半截记录。新增 `scripts/audit-session.mjs`，按加载器规则审计任意会话日志，`--fix` 先备份再截掉带非法行的尾部帧——已经被 1.1.0 写坏的会话可以靠它救回来。回归测试改为按真实日志规则校验每一行的 turn/step，共 24 项。
- **1.1.0**：新增更新失败排查工具。`scripts/check-release-age.mjs` 读取 profile 依赖、查询 npm 发布时间，列出被 DSH 的 `minimumReleaseAge` 供应链策略拦下的包，并直接输出要写进 `minimumReleaseAgeExclude` 的行；README 增加对应的故障排查章节。本插件在 profile 中是 `link:` 依赖，pnpm 不会从 registry 解析它，因此不会触发该策略。运行时行为与 1.0.1 一致。
- **1.0.1**：文档与自动化。两个 README 标题下新增 CI / npm / License: MIT / DSH 版本 / Node 版本 / 市场收录六个徽章；新增 GitHub Actions 工作流 `.github/workflows/ci.yml`（Node 24 上执行 `npm test`，零依赖无需安装）；回归测试新增徽章与工作流断言，避免以后文档或 CI 悄悄掉队。运行时行为与 1.0.0 完全一致。
- **1.0.0**：首个稳定版。这一版把「筛除」的视觉反馈彻底落到被选中的对话节点自身上——18px 圆角底色加一层内收的柔和投影，节点自身就是高亮边界，所以永远不会溢出对话列，也不会盖住侧栏或面板；整段、单条、你自己的发言、回合内的提示卡片共用同一套高亮，提示卡片在点下「筛除」的同一帧就出现反馈。此前那套绝对定位幕层（量不准、随滚动脱离选区、还会跑到窗口其他位置）连同它的定位与测量逻辑一并删除，选中时反复重建幕层的闪烁问题也随之消失。特效、模式切换与长列表性能沿用 0.7.5 的方案。测试：23 项宿主端 + 10 项文档 + 客户端装配。
- **0.7.5**：修掉三处观感问题。① 对话内「筛除」的高亮改为画在被选中的对话节点自身上——`border-radius:18px` 的圆角底色加一层内收的柔和投影，不再生成绝对定位的幕层（那个幕层量不准、会随滚动脱离选区，还会溢出到对话列以外）。节点自身就是边界，因此高亮永远不会超出对话，也不会盖住侧栏；整段、单条、你的发言、回合内的提示卡片共用同一套样式，边角统一圆角。② 回合内的提示卡片进入待确认状态时同样套上这套高亮，终于有视觉反馈（此前只换按钮）。③ 特效重做：移除整屏遮罩模糊，改为面板单层 `blur(22px) saturate(180%)` 加静态高光，开与关肉眼可辨；「按整段 / 按单条消息」切换改为缓存即时渲染加一次性 `.22s` 淡入位移，不再闪烁；每行加 `content-visibility:auto`，并移除渲染时 O(n²) 的 `items.indexOf`。回归测试同步改为：高亮必须画在节点上并带 18px 圆角与内收投影、不得再出现任何绝对定位幕层、遮罩不得再模糊、特效开启时面板必须有磨砂、列表动画只能挂在特效开关下、列表渲染不得回到平方级。
- **0.7.4**：重做面板视觉以保证流畅——移除持续占用合成器的液态玻璃层（全屏遮罩模糊、面板 `blur(46px)`、两团 `blur(46px)` 装饰光斑与流光层，以及 3 个循环动画；开启时它们会让每一帧都重新采样背景，实测掉帧）。默认改为宿主 DSW 变量的原生外观，新的「特效」开关（默认关闭）才加上两层大面模糊与一次性入场动画，并由根属性 `data-dts-effects` 一键熔断插件渲染的所有 filter / animation / transition。对话内的 ✓ / ✕、范围胶囊与选中高亮同步改用宿主变量，两个旧偏好合并为单个 `dts-effects`；新增样式预算回归测试（禁止循环动画、禁止装饰模糊层、`backdrop-filter` 只能挂在特效开关下）。
- **0.7.3**：适配并验证 DeepSeek Harness `0.2.2-rc.3`——逐包比对 rc.2/rc.3 两个 app.asar，插件依赖的 `dsh-client-ui-chat`（聊天节点定义、`data-chat-node-key` 等 DOM 属性、动作行悬停门控）、`dsh-client-ui-conversation`（节点 key 公式与插槽）、`dsh-session`、`dsh-session-persistence-jsonl`（format v4 写入校验）、`dsh-token-meter`、`dsh-host-webserver`、`dsh-agent-loop` 全部字节一致；rc.3 唯一新增的插槽是 `sidebar.session.action`，本插件用到的 `conversation.session.header.utilities` 与 `conversation.chat.assistant-actions` 定义未变。新增 `pins the chat node key mapping of DSH 0.2.2-rc.3` 回归测试（导出 `contextKey` / `nodeKeysForEvent` 并固化 12 组映射，含"提示类事件不属于 surface、因此没有持久消息 id"这一前提），文档里的引擎下限同步抬到 rc.3；运行时行为无变化。
- **0.7.2**：文档修订——恢复仓库里对「外观与动效」小标题的精简措辞（去掉冗余的「（明亮通透）」），中英文 README 保持一致；运行时行为无变化。
- **0.7.1**：纯文档更新——新增英文 README（`README.en.md`）与中英各自的 About 详情文档（`docs/DETAIL.md`、`docs/DETAIL.zh.md`）和无文字预览插图，英文界面下插件详情页不再回落到中文 README；同时修正说明里过时的 `step: 0` 示例。
- **0.7.0**：修复致命缺陷——筛除标记此前以 `turn/step = 0` 写入，而 DSH 的 format v4 写入校验要求两者必须为正数，于是自 0.2.0 起每次筛除都在第一步失败（`append_failed`），从未真正移除任何内容；现在标记使用 `turn ≥ 1`、`step = index + 1`。同时新增回合内提示卡片（已停止 / 本轮运行失败 / 已重试模型请求 / 上下文压缩等）的原位筛除与「恢复提示」，写入失败改为插件自己的错误说明而不再泄漏底层校验器文本，并修掉了每行助手消息都会重复请求 hidden 接口的性能问题。
- **0.6.0**：对话里的每一行都能筛除（自己的发言左侧新增悬浮入口）；选中范围新增「提问 / 回复」；已停止与处理失败的回合同样可删；移除选中阴影左侧的黑色竖条；液态玻璃改为明亮通透的浅色玻璃。
- **0.5.1**：✓ 改为确认删除、✕ 取消；筛除后内容直接从对话中消失（可撤销）。
- **0.5.0**：原位选中 + 液态玻璃面板与动效开关。
- **0.4.0**：对话旁「筛除」入口、搜索与「将要删除的内容」预览。

## 开发

```bash
git clone https://github.com/GuYou9799/dsh-turn-sieve.git
cd dsh-turn-sieve
npm test
```

项目结构：

```text
lib/index.js        Host 插件：HTTP 路由（groups/prune/undo/lookup/hidden）、分组、surface 替换、隐藏区间推导、撤销、Agent 工具
lib/client.js       Web 客户端：会话头部入口、助手回复/自己发言/提示卡片上的原位「筛除」、✓ 确认、聊天节点隐藏、宿主原生外观、搜索与预览
locale/*.json       插件元数据（各语言的标题、描述与 About 详情文档路径）
docs/               About 页详情文档（中英各一份）与预览插图
cordis.patch.yml    Bundle 插入补丁
test/*.mjs          分组、移除、撤销、lookup、隐藏状态、文档与客户端加载测试
README.md           双语说明：中文正文后直接接英文正文
```

本地安装：

```bash
# 在 DSH 中执行，或使用 GUI 的“安装本地 Bundle”
dsh plugin add /absolute/path/to/dsh-turn-sieve
```

## 作者的话

作者目前还是学生，没有很多时间琢磨特效，插件不可避免会有很多不合理的特效或者 bug。感谢大家的支持。

## 反馈

欢迎指出插件的不合理之处，或者聊聊合作——任何想法都可以直接发邮件。看到了我都会一一回复。

邮箱：**microguyou@outlook.com**

## License

MIT © 2026 Gu You

## Installation

In the DSH Web plugin page click **Add plugin** and enter:

```text
dsh-turn-sieve
```

or from the command line:

```bash
dsh plugin add dsh-turn-sieve
```

No restart is needed: open any session and the funnel icon with **Turn Sieve** is already in the top-right utilities area.

## Usage

1. Open a session that already has several turns.
2. Click **Turn Sieve** at the top right. The panel is host-native: no backdrop blur, no looping animation, and it follows the light and dark themes.
3. Pick a mode:
   - **By exchange**: one prompt together with every reply and tool call it produced, treated as a whole;
   - **By message**: tick individual messages, for example to drop one long reply or one tool output.
4. Type a keyword in the search box above the list to narrow it down. Once rows are ticked, a sticky **About to remove** panel appears above the list; it mirrors the original prompt and reply from the conversation so you can double-check before confirming.
5. Tick whatever you no longer need (multi-select, or select every removable row).
6. Click **Remove selected exchanges / messages**, then click once more to confirm.
7. Changed your mind? Click **Undo last removal** and confirm to restore the most recent removal.

### Sieve straight from the chat (recommended)

When you would rather not open a long list, work directly in the conversation — **every row works**:

- **Assistant reply**: hover it and **Sieve** appears in the action row on the right;
- **Your own message**: hover it and **Sieve** floats in on the left of the bubble;
- **No dialog at all**: the click selects that part in place — deeper background, 18px rounded corners at both ends, soft shadow (and no black bar on the left any more);
- Default scope: **Exchange** when you enter from an assistant reply, **Prompt** when you enter from your own message; if a scope is protected the plugin falls back to an available one;
- Four scopes appear automatically, depending on what the part actually contains:
  - **Exchange**: this prompt plus every assistant reply and tool call it produced;
  - **Prompt**: only your messages in this part, keeping the assistant reply;
  - **Reply**: only the assistant replies and tool calls in this part, keeping your prompt;
  - **Only this**: just the message you clicked (offered when **Reply** spans more than one message);
- The highlight follows the scope switch immediately, so you can see exactly which rows will go before confirming;
- **✓** removes: the content **vanishes from the transcript at once** (the client hides the corresponding chat nodes) and leaves the following context;
- **✕** cancels the selection and everything looks as before;
- Afterwards, **Undo last removal** in the Turn Sieve panel makes the content reappear in its original place.

#### Stopped and failed turns can be sieved too

As long as the agent is **not currently running**, the newest exchange is no longer locked — turns you stopped manually, that timed out or that failed can be sieved like any other. Only while the agent is still working does the newest exchange show as in progress and refuse removal, so a context that is being written is never damaged.

#### In-turn notice cards can be sieved as well

Cards such as **Stopped**, **This turn failed**, **Model request retried**, **Length limit reached**, **Context compaction** or **Command** show a **Sieve** button in their top-right corner on hover; click it and confirm with **✓** to hide the card, or **✕** to cancel. When you sieve a whole exchange, that turn's notice cards disappear with it, so nothing misleading is left behind for the next turn.

Worth stating plainly: these notices are **not part of the model context** — a DSH surface only contains `system/message`, `developer/message`, `user/message`, `assistant/message` and `tool/result`. Notice cards are interface state; they cannot mislead the model, but they do clutter reading. Hiding them is therefore purely a front-end action, recorded per session in the browser (`localStorage` key `dts-notices:<sessionId>`), and **Restore notices (N)** at the bottom of the main panel brings all of them back.

Every row in the list shows (and lets you verify):

- how the exchange or message starts;
- which turn it belongs to and how many messages it contains (exchange mode);
- roughly how many tokens it occupies;
- how many tool calls it contains;
- whether it is a runtime injection;
- why it is protected, when it is.

After removal these parts no longer enter the following model context. The transcript and the list drop them immediately; the prune marker itself reaches the log when that chat starts its next step (DSH format v4 requires every row to carry the turn/step that is actually open — a row placed anywhere else makes the whole session unreadable on the next load), and from that moment the model context is shorter. If that chat never runs another step, no marker is written and the parts reappear after a reload; simply remove them again.

## The two modes

### By exchange

- A new part starts at every **real user input** and collects every assistant reply and tool call that input triggered;
- The system prompt and the initial session context are protected;
- **The newest part is protected only while the agent is still running**: stopped, failed or already finished turns can be removed normally;
- Best for clearing a whole wrong direction or a long debugging detour.

### By message

- One selectable unit per message;
- An assistant message containing a tool call is removed together with the matching tool results, so no dangling tool-call history is left;
- Only the system/developer context at surface node 0 is protected, **the newest turn is not** — the point of this mode is dropping one unwanted reply;
- Best for a single very long tool output, a repeated answer or an irrelevant greeting.

## Undo

- Only the **most recent** removal keeps an undo record;
- Undo re-appends the original messages to the session log and lifts the client-side hiding for that range. Assistant replies and tool calls reappear **in place**; a restored user prompt gets a fresh message id and therefore shows up at the end of the transcript, but it does re-enter the following context;
- Undo records live in Host process memory and are gone after a DSH restart;
- Undo is refused while the assistant is replying — wait for the turn to finish.

## Safety boundaries

- **The raw log is never deleted.** The plugin only appends an empty `system/message` event to the session and covers the selected range with a `replace` surface operation. The original events stay intact in the session log and remain available for export or audit.
- **"Gone from the transcript" is a client-side visual clear.** The Host derives the affected chat nodes for a pruned range (`GET /api/dsh-turn-sieve/hidden`) and the client hides them. After a page refresh, a session reload or a DSH restart the hidden set is rebuilt automatically from the removal markers in the log — no extra switch involved.
- **The system prompt and the initial session context are protected.** System/developer context containing surface node 0 is never removed.
- **Exchange mode protects only the newest turn, and only while it runs.** Message mode allows removing recent content, but a tool call and its results always stay together.
- **No changes while the assistant is replying.** The plugin refuses to modify an unfinished turn; try again once it ends.
- **Tool calls are never split.** An assistant tool call and its matching tool result are treated as one unit, so no incomplete tool history is produced.
- **Undo is one level deep** and kept in memory, so it is lost when the Host restarts.
- **Hiding notice cards is local view state.** They were never in the model context; the record is kept per session in the browser `localStorage`, so another browser or cleared site data shows them again. **Restore notices** in the panel footer recovers them at any time.
- **Write failures are reported honestly.** If DSH rejects the sieve marker (for example because the session is being written), the plugin returns its own explanation instead of leaking the underlying validator text, and it never leaves a half-removed state.

## Relation to context-compaction plugins

`dsh-turn-sieve` is not automatic compaction:

- Compaction plugins (`dsh-compaction-basic`, `billion-context`, …) summarise older content into a checkpoint automatically when the context approaches its limit;
- Turn Sieve is **manual and selective**: you decide which exchanges or messages stopped mattering and remove them from the future context directly, without generating a summary and without spending an extra summarising request.

Both can be installed at the same time.

## How it works

A DSH `Session` has a "surface": the log keeps every event, while the surface decides which events are projected into model messages. `dsh-turn-sieve` does the following:

1. It reads `session.surface.nodes` and scans the events in surface order:
   - Exchange mode: every **real user input** opens a new part. The runtime context DSH injects at each step (`source.kind === 'runtime-context'`, plus `Time sampled...`, `Current runtime context.`, `<system-reminder>`, `<hindsight_pages>` and friends in older sessions) is recorded as `user/message` too, but it is merged into the current part instead of splitting it. The leading system/developer context forms its own protected part.
   - Message mode: one unit per event; a tool call inside an assistant message waits for its matching tool result and both merge into one atomic unit; empty system markers left by earlier removals stay hidden.
2. For every unit it builds a preview, a message count, a tool-call count and a token estimate.
3. When you confirm, it appends this for each selected range:

```js
session.append('system/message', {
  turn,                       // >= 1, format v4 requires a positive turn
  step: index + 1,            // >= 1, format v4 requires a positive step
  message: { id, role: 'system', source: { kind: 'system-prompt' }, content: [] },
}, {
  surfaceOp: { op: 'replace', startSeq, endSeq },
  sourceEventSeqs: shadowedSeqs,
});
```

An empty system message is never projected into a model message, so the whole range disappears from `deriveMessages()`; the log itself is untouched.

4. Before removing, the covered original events are copied into an in-memory undo slot. Undo re-appends them with `surfaceOp: 'append'` and writes a `turn-sieve-restored-…-r<startSeq>-<endSeq>` marker.
5. Every removal marker encodes the range it covered in its message id (`turn-sieve-<stamp>-<index>-r<startSeq>-<endSeq>[-t<turns>][-n<noticeTurns>]`). `hiddenState(session)` only has to scan the session events to recover "which ranges were sieved": every event inside a range maps to a chat node key (`13:input-message<messageId>`, `14:assistant-step<turn>:<step>`, `9:tool-call<callId>`, `16:developer-message<messageId>`), plus the turn numbers fully contained in the range for exchange mode. The client receives `{ keys, turns, noticeTurns, ranges }`, hides those DOM nodes, collapses a turn container once all of its children are hidden, and a `MutationObserver` re-applies everything after paging or remounting.

> Note: a replacement invalidates the KV-cache prefix from that range onwards. The next request carries visibly less input, while first-token latency may shift slightly — the normal cost of a surface replacement.

## Agent tool

The plugin also registers a `turn_sieve` tool, so the assistant can list, remove or undo when you explicitly ask:

- `action: "list"`: returns the units of the current session with protection flags and token estimates; `mode` may be `group` or `message`;
- `action: "prune"`: pass `mode` and `ranges: [{ startSeq, endSeq }]` to remove;
- `action: "undo"`: restores the most recent removal.

Tool and interface share the same Host logic, so they behave identically, and removals still only affect the current session.

## Appearance and effects

- **Effects are paused for now**: the visual-effects work is on hold because of the author's own limitations; it will be considered again once it is worth shipping. Ideas are welcome by email.
- **Host-native surfaces only**: the panel uses the host DSW variables directly (scrim `--dsw-alias-bg-mask-1`, surface `--dsw-alias-bg-overlay`, border `--dsw-alias-border-l2`) and follows both light and dark themes. No backdrop blur, no decorative highlight, no looping animation — an idle panel costs nothing per frame.
- **One-shot motion only**: every animation runs once and touches `opacity` / `transform` alone (compositor-only). Switching between the exchange and single-message views renders the previous payload instantly and refreshes quietly in the background, so there is no "clear → loading → repopulate" flicker.
- **Long lists stay cheap**: every row carries `content-visibility:auto` with `contain-intrinsic-size`, so 1300+ messages only paint the rows in view.
- With `prefers-reduced-motion: reduce`, animation durations drop to `.01ms` and only the static look remains.
- **The highlight is painted on the selected messages themselves**: no extra absolutely positioned layer — measured against a chat that scrolls, pages and re-renders it kept ending up outside the conversation column, while a node background cannot exceed the node by construction. Each selected chat node gets its own rounded tint (`border-radius:18px`, a translucent `currentColor` fill) and a contained soft shadow.


## Limitations

- Only sessions currently active in the Host are supported; open an archived or unloaded session first.
- **Sieve** on an assistant reply appears in that reply's action row (only once the turn has finished); on your own messages it floats in from the left of the bubble on hover.
- "Gone from the transcript" is a client-side visual clear: the raw log is kept, so exporting the session or opening it on another device still shows the full content.
- The hidden set is derived per session and applied per browser tab; another tab needs a refresh to catch up.
- Undo covers only the most recent removal and only lives in memory; earlier removals cannot be undone after a restart (already hidden content stays hidden).
- Token counts come from `tokenMeter` estimates and are shown as approximate — use them to compare relative sizes.
- Requires DSH `>= 0.3.0-rc.4`, verified on `0.3.0-rc.4` (Node.js `>= 24.9.0` for this plugin).

## Troubleshooting: a release-age error while updating another plugin

If updating any plugin in Plugin Manager fails outright and the log shows `ERR_PNPM_RESOLUTION_POLICY_VIOLATIONS_UNHANDLED` or “1 package violates the policy”, the blocker is DSH's supply-chain policy rather than this plugin:

- DSH installs plugins with pnpm and enables `minimumReleaseAge` (an observation window, about 24 hours): a version younger than the window may not be installed automatically.
- pnpm 11 verifies the **whole** lockfile before any mutation, so a single package still inside the window aborts the entire install — even when the plugin you are updating is a different one.
- This plugin is a `link:` dependency in the profile (it points at a local directory), so pnpm never resolves it from the registry and it cannot be the offending package.

Find the package that trips it:

```bash
node scripts/check-release-age.mjs
```

The script reads the profile's dependencies, asks npm when each one was published, lists the ones still inside the window and not yet exempted, and prints the lines to add.

Fix: append those lines under `minimumReleaseAgeExclude` in `~/.dsh/profiles/desktop/pnpm-workspace.yaml`:

```yaml
minimumReleaseAgeExclude:
  - some-package@1.2.3
```

Or bypass the window once by passing `--config.minimum-release-age=0` to the pnpm command. The lines can be removed once the window has passed.

## Troubleshooting: a session that refuses to load (`does not match an open turn and step`)

If DSH reports `stored session … is corrupt: SessionFormatError: system/message does not match an open turn and step` when opening a chat, the cause is a prune marker that 1.1.0 and earlier wrote outside a turn; 1.2.0 can no longer produce such a row. Existing logs can be checked and repaired in place:

```bash
node scripts/audit-session.mjs "C:/Users/<you>/.dsh/sessions/<project>/<session id>/session.v4.jsonl.zstd"
```

It decompresses the log frame by frame, checks the turn/step of every row against the loader's rules, lists the offending rows and shows the result after dropping them. Once you have confirmed the violations are only trailing prune markers, repair the log:

```bash
node scripts/audit-session.mjs "<log path>" --fix
```

`--fix` first backs the log up to `<log path>.bak`, then truncates the trailing frames that hold the offending rows (a marker is always written last) and re-audits. It refuses to touch a log whose violations are not trailing, or whose very first frame already violates the rules — restore from the backup in that case.

## Changelog

- **1.4.3**: adapted to DeepSeek Harness `0.3.0-rc.4`. The rc.4 session surface, `system/message` turn/step validation, queued prune and undo writes, token metering and web routes were checked, then exercised in an isolated rc.4 Host: the host booted, the client loaded, and all 6 session regressions passed. No change to the host calls was needed; runtime behaviour matches 1.4.2. This release raises the host engine floor to rc.4 and makes the README bilingual, with the English body directly after the Chinese, while keeping the GitHub About and market description concise in both languages.
- **1.4.2**: the closing note is split into **A note from the author** and **Feedback** — the former states the author's situation, the latter carries the contact address and the invitation to collaborate. The npm page renders the README that ships inside the package, so this documentation change needs a release to reach it. Runtime behaviour is identical to 1.4.1.
- **1.4.1**: two changes. (1) The **Effects** switch and everything behind it are gone — the frosted panel, the static highlight, the entrance animations and the `data-dts-effects` root attribute were all removed, so the panel has exactly one look: host-native surfaces that follow the light and dark themes. The retired preference keys (`dts-effects`, `dts-glass`, `dts-motion`) are cleared on first run, so no unreachable styling is left applied. (2) The panel header gains a **☆ 点个Star** button that opens the repository in a new tab. It never reports "Starred": GitHub exposes no unauthenticated way to ask whether a visitor starred a repository, so a local flag would dress a guess up as state — and the one thing this button must not do is claim something the user did not do.
- **1.4.0**: fixes two real defects. (1) The sieve scoped the wrong thing. DSH records every injected context — time hints, plugin context, the skill catalog, model switches, compaction checkpoints — as a `user/message` surface node, and the plugin only recognised `runtime-context`; every other kind counted as something the human said, so each one started a new exchange. The real prompt ended up alone in a group that closed before the reply arrived: choosing "Exchange" removed only the prompt and left the reply behind, and "Prompt" could not select it either. A `source.kind` allow-list now covers all eight injected kinds; measured on one session the grouping went from 181 groups back to 57, with the prompt and its reply in the same exchange again. (2) The preview never covered the region. It tinted each row on its own, but a DSH row is a transparent band, the bubble inside it is opaque, and rows are separated by gaps — and the collapsed process group's root carries only `data-chat-group-key`, never `data-chat-node-key`, so that block was never tinted at all. The preview is now one region painted inside the transcript scroll container: contiguous rows merge into a rounded box, a covered process group is covered whole, and because the boxes live in the transcript's own coordinates the region travels with its rows instead of drifting upward on a wheel turn. Regression tests cover both "injected context never splits an exchange" and the no-drift geometry; 27 host tests + 13 docs tests + the client assembly all pass.
- **1.3.2**: adapted to and verified against DeepSeek Harness `0.2.2-rc.5`. Comparing rc.3 with rc.5 package by package showed that every host seam this plugin uses is unchanged, so this release carries no code change: the 25 `data-chat-*` / `data-turn-*` DOM attributes and the assistant action row of `dsh-client-ui-chat`, the node key formula `conversationContextKey` of `dsh-client-ui-conversation` (still `${kind.length}:${kind}${id}`) and its 32 slot ids, all 31 files of `dsh-session`, `dsh-token-meter`, the `ctx.webServer.register` route contract of `dsh-host-webserver` (only its `package.json` differs), and the `requireStep` validation plus the `system/message` turn/step check of `dsh-session-persistence-jsonl` are all byte-identical. The one behaviour change in rc.4 — web search now picks its provider per model route inside `dsh-web` — does not touch this plugin, and the only addition to the persistence worker's error codes between rc.3 and rc.5 is `CONTENT_REFUSED` (a DeepSeek refusal), which this plugin never classifies: a refused turn still renders as a host notice card and can still be sieved. Runtime behaviour is identical to 1.3.1.
- **1.3.1**: fixes a string the plugin marketplace misreads. The client build stamp was written as four dot-separated numbers, `1.3.1.0` (exposed on `document.documentElement.dataset.dtsBuild` so a stale bundle is a one-line check), and the market's trust scanner read it as an IPv4 literal — which put a "uses literal IP 1.3.1.0 for network access" red line on this plugin's listing. It is now `1.3.1+b0`: same diagnostic, runtime behaviour identical to 1.3.0.
- **1.3.0**: fixes a group of sieve-button problems. (1) Messages that rendered later — and notice cards that only appear mid-conversation, such as “this turn failed” — had no button at all: the refresh MutationObserver callback referenced two identifiers that had long been deleted, so it threw on the very first DOM change and nothing was ever refreshed after mount. Rows already present at mount got a button, everything rendered afterwards did not. The callback now uses a real predicate (it ignores the plugin's own dts- elements), so new messages, new cards and full transcript repaints all get their button. (2) The button covered the message text: it floated on the corner of the bubble, which lands on the words as soon as a message fills the row. It now has its own row directly under the bubble — the same approach DSH uses for its turn-tail action row: a reserved 22px row that only fades in on hover — so it occupies its own space and can never cover the text. (3) The sieve control on a notice card is no longer a permanent little icon: it became the same capsule as the one under a bubble (22px tall, rounded, hairline border, two-layer shadow) and is fully transparent and click-through until the card that owns it is hovered, then it fades in and disappears when the pointer leaves; it stays visible while armed or while a request is in flight. The button inside the assistant action row is untouched. (4) Fixed a stack of identical buttons on one message: a hot-reloaded client module left the previous instance's roots in the DOM, up to eight deep. Each control now carries an instance owner id and a new instance evicts leftovers it does not own. (5) Fixed the button vanishing exactly when the pointer reached it: its box sat entirely outside the bubble, across a margin that is not hit-testable, so row hover dropped first. The box now overlaps the bubble by 8px, so the hover never breaks and the click lands. (6) The assistant turn-tail action row sat only 4px above the next user message and looked like it was covering it; it now carries a 16px bottom margin (outer spacing only, the host box is unchanged). This release also reverts an experiment that added 44px of bottom padding to the transcript scroller: the last message needs no sieve button at all, and the spacing between the composer and the transcript should not change for it. Regression suite: 24 host + 13 docs + client assembly, all passing.
- **1.2.0**: fixes a serious bug that could make an entire session unopenable. 1.1.0 and earlier appended the prune marker to the end of the log and stamped it with a fabricated `turn: 1 / step: 1`; format v4 requires every `system/message` row to carry the turn/step that is actually open, so a single removal made outside a turn (after a reply had finished, for example) left the chat failing to load with `SessionFormatError: system/message does not match an open turn and step`. Removal and undo are now queued: a marker is written only when that chat really starts its next step, using that step's own coordinates, so an illegal row can no longer be produced, while the transcript still hides content immediately. Also fixed: every marker of one multi-range removal shares the single open step; a failed write no longer leaves the transcript stuck hidden and reports the reason in the panel; undoing a removal that was never written simply cancels the queue (`cancelled: true`) instead of leaving a half-record. Adds `scripts/audit-session.mjs`, which audits any session log against the loader's rules row by row and, with `--fix`, backs the log up and truncates the trailing frames holding the offending rows — that is how an already-corrupted 1.1.0 session is recovered. The regression suite now validates the turn/step of every written row against the real log rules (24 tests).
- **1.1.0**: adds a diagnostic for failed plugin updates. `scripts/check-release-age.mjs` reads the profile's dependencies, asks npm when each one was published, lists the packages held back by DSH's `minimumReleaseAge` supply-chain policy, and prints the exact lines to add under `minimumReleaseAgeExclude`; the readme gains the matching troubleshooting section. This plugin is a `link:` dependency in the profile, so pnpm never resolves it from the registry and it cannot trip that policy. Runtime behaviour is identical to 1.0.1.
- **1.0.1**: docs and automation. Both readmes gained six badges under the title (CI, npm, License: MIT, DSH version, Node version, market listing); a GitHub Actions workflow (`.github/workflows/ci.yml`) runs `npm test` on Node 24 with no dependency install; the regression suite now asserts the badges and the workflow, so the docs and CI cannot silently fall behind. Runtime behaviour is identical to 1.0.0.
- **1.0.0**: first stable release. The selection feedback now lives on the selected chat nodes themselves — an 18px rounded tint plus one contained soft shadow — so a node is its own boundary: the highlight can never spill outside the conversation column or cover the sidebars and the panel. Whole exchanges, single messages, your own prompts and in-turn notice cards all share the same highlight, and an armed notice card shows it in the same frame as the click. The old absolutely positioned veil (measured wrong, drifting away while scrolling, sometimes landing elsewhere in the window) is deleted along with all its positioning and measurement code, so the flicker caused by rebuilding it on every paint is gone too. Effects, mode switching and long-list performance follow the 0.7.5 design. Tests: 23 host + 10 docs + client assembly.
- **0.7.5**: three visual problems fixed. (1) The in-chat selection highlight is now painted on the selected chat nodes themselves — an 18px rounded tint plus one contained soft shadow — instead of a separate absolutely positioned layer, which was measured wrong, drifted away from the selection while scrolling and spilled outside the conversation column. The node is its own boundary, so the highlight can never exceed the conversation or cover the sidebars, and whole exchanges, single messages, your own prompts and in-turn notice cards all share the same rounded styling. (2) An armed in-turn notice card now gets that same highlight, so it finally gives visible feedback (before, only its buttons changed). (3) Effects were rebuilt: the full-viewport scrim blur is gone, replaced by a single frosted panel layer (`blur(22px) saturate(180%)` plus a static specular highlight) that is visibly different from the off state; switching between “By exchange” and “By message” renders from cache with a one-shot `.22s` fade instead of flashing; every row gained `content-visibility:auto` and the O(n²) `items.indexOf` call was removed. The style-budget test now pins all of it: the highlight must be painted on the nodes with an 18px radius and a contained shadow, no absolutely positioned layer may return, the scrim must not blur again, effects on must frost the panel, the list animation must stay behind the effects switch, and list rendering must not go quadratic again.
- **0.7.4**: the panel look was rebuilt for smoothness — the liquid-glass layers that kept the compositor busy are gone (a full-viewport scrim blur, a `blur(46px)` panel, two `blur(46px)` decorative blobs with a sheen layer, and three looping animations; while enabled they made every frame re-sample the backdrop and measurably dropped frames). The default is now the host-native DSW surface, a new **Effects** switch (off by default) adds blur to two large surfaces plus one-shot entrances, and the root attribute `data-dts-effects` force-disables every filter / animation / transition the plugin renders. The in-chat ✓ / ✕, scope pills and selection highlight now use host variables too, the two stored preferences merge into a single `dts-effects`, and a style-budget regression test now forbids looping animations and decorative blur layers and only allows `backdrop-filter` behind the effects switch.
- **0.7.3**: adapted to and verified against DeepSeek Harness `0.2.2-rc.3` — the rc.2 and rc.3 `app.asar` archives were compared package by package, and every dependency of this plugin is byte-identical: `dsh-client-ui-chat` (chat node definitions, the `data-chat-node-key` DOM attributes, the hover-gated action row), `dsh-client-ui-conversation` (the node key formula and the slots), `dsh-session`, `dsh-session-persistence-jsonl` (the format v4 write validator), `dsh-token-meter`, `dsh-host-webserver` and `dsh-agent-loop`. The only slot rc.3 adds is `sidebar.session.action`; the `conversation.session.header.utilities` and `conversation.chat.assistant-actions` definitions this plugin uses are unchanged. Adds the `pins the chat node key mapping of DSH 0.2.2-rc.3` regression test (`contextKey` / `nodeKeysForEvent` are now exported and 12 mappings are pinned, including the premise that notice events are not surface events and therefore have no durable message id), and the documented engine floor moves to rc.3; no runtime behaviour change.
- **0.7.2**: documentation only — restores the shorter **Liquid glass** bullet label in the appearance section (the redundant “(bright and translucent)” suffix is gone) so both readmes agree; no runtime change.
- **0.7.1**: documentation only — an English readme (`README.en.md`), a localized About document per locale (`docs/DETAIL.md`, `docs/DETAIL.zh.md`) with a text-free preview illustration, so the plugin detail page no longer falls back to the Chinese readme in an English UI; the stale `step: 0` sample is corrected as well.
- **0.7.0**: fixes a fatal bug — the sieve marker used to be written with `turn/step = 0` while the DSH format-v4 writer requires both to be positive, so since 0.2.0 every sieve failed at the very first step (`append_failed`) and nothing was ever removed; markers now use `turn >= 1` and `step = index + 1`. Also adds in-place sieving of in-turn notice cards (Stopped / This turn failed / Model request retried / Context compaction …) with **Restore notices**, reports write failures with the plugin's own message instead of leaking validator internals, and removes the repeated hidden-state request that every assistant row used to trigger.
- **0.6.0**: every chat row can be sieved (a floating entry on the left of your own messages); new **Prompt / Reply** scopes; stopped and failed turns became removable; the black bar on the left of the selection shadow is gone; the liquid glass turned bright and translucent.
- **0.5.1**: ✓ now confirms the removal and ✕ cancels; removed content disappears from the transcript (undoable).
- **0.5.0**: in-place selection plus the liquid-glass panel and its motion switch.
- **0.4.0**: the **Sieve** entry beside the conversation, search and the **About to remove** preview.

## Development

```bash
git clone https://github.com/GuYou9799/dsh-turn-sieve.git
cd dsh-turn-sieve
npm test
```

Project layout:

```text
lib/index.js        Host plugin: HTTP routes (groups/prune/undo/lookup/hidden), grouping, surface replacement,
                    hidden-range derivation, undo, agent tool
lib/client.js       Web client: session header entry, in-place Sieve on assistant replies, your own messages and
                    notice cards, ✓ confirmation, chat-node hiding, host-native panel, search and preview
locale/*.json       Plugin metadata (title, description, detail document per locale)
docs/               About-page detail documents and the preview illustration
cordis.patch.yml    Bundle insertion patch
test/*.mjs          Grouping, removal, undo, lookup, hidden state, docs and client-load tests
```

Install locally:

```bash
# Run inside DSH, or use "Install local bundle" in the GUI
dsh plugin add /absolute/path/to/dsh-turn-sieve
```

## A note from the author

The author is still a student and has little time to spend on visual polish, so the plugin inevitably carries rough edges and bugs. Thank you for the support.

## Feedback

Anything unreasonable in the plugin, or an idea worth collaborating on — email is the way to reach me. I reply to every message I see.

Email: **microguyou@outlook.com**

## License

MIT © 2026 Gu You
