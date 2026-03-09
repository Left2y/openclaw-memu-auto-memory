# autoRecall 集成指南

## 方案选择

### 方案 A: Agent 自觉遵守（推荐，最简单）

在 `AGENTS.md` 中添加规则，让 agent 在每次回复前自动调用 autoRecall。

**优点**：无需修改代码，立即生效  
**缺点**：依赖 agent 自觉

### 方案 B: Bootstrap 脚本加载

创建 bootstrap 脚本，在会话开始时加载 autoRecall 函数。

**优点**：自动化程度高  
**缺点**：需要修改 OpenClaw 配置

### 方案 C: 包装用户输入

创建一个中间层，在用户输入到达 OpenClaw 前先调用 autoRecall 并注入上下文。

**优点**：完全自动化  
**缺点**：需要修改消息路由

---

## 推荐方案：方案 A + C 混合

### 步骤 1: 更新 AGENTS.md

添加以下规则到 `AGENTS.md`：

```markdown
## 🧠 autoRecall 自动记忆检索

**强制规则**：在处理用户消息前，必须先调用 autoRecall 检索相关记忆。

### 执行步骤

1. 调用 autoRecall: `node ~/.openclaw/workspace/skills/memu-auto-recall/auto-recall.js "<用户输入>"`
2. 如果有返回记忆上下文，将其注入到系统提示中
3. 基于增强后的上下文回复用户

### 示例

用户输入："上次我说的那个计划是什么？"
→ 调用 autoRecall
→ 获取记忆上下文
→ 基于记忆回复
```

### 步骤 2: 创建快捷调用函数

在 `~/.openclaw/workspace/scripts/auto-recall-cli.js`:

```javascript
#!/usr/bin/env node
const { autoRecall } = require('../skills/memu-auto-recall/auto-recall');

async function main() {
  const input = process.argv.slice(2).join(' ');
  if (!input) {
    console.log('__NO_RECALL__');
    process.exit(0);
  }
  
  const result = await autoRecall(input);
  console.log(result || '__NO_RECALL__');
}

main();
```

### 步骤 3: 测试

```bash
# 测试触发
node ~/.openclaw/workspace/scripts/auto-recall-cli.js "上次说的减肥计划"

# 测试不触发
node ~/.openclaw/workspace/scripts/auto-recall-cli.js "今天天气不错"
```

---

## 自动化集成（高级）

如果需要完全自动化（无需 agent 手动调用），需要修改 OpenClaw 的消息处理管道。

### 修改 `~/.openclaw/agents/main/bootstrap.js`

在 bootstrap 中添加：

```javascript
const { preMessageHook } = require('~/.openclaw/workspace/skills/memu-auto-recall/auto-recall');

// 注册 pre-message 钩子
openclaw.on('message:before', async (event) => {
  const modified = await preMessageHook(event);
  return modified || event;
});
```

**注意**：这需要 OpenClaw 支持事件钩子系统。如果不支持，需要等待官方插件 API。

---

## 当前最佳实践

由于 OpenClaw 插件系统可能不支持 pre-message 钩子，**推荐以下临时方案**：

1. **手动调用**：在需要时显式调用 autoRecall
2. **Agent 自觉**：在 AGENTS.md 中规定 agent 在回复前自动检索
3. **等待官方支持**：关注 OpenClaw 插件 API 更新

---

## 性能优化建议

1. **缓存检索结果**：相同查询在 5 分钟内不重复检索
2. **异步调用**：不阻塞主消息处理流程
3. **限流**：每分钟最多调用 10 次 autoRecall

---

*最后更新：2026-03-09*
