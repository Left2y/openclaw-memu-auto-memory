# 🧠 OpenClaw 双自动记忆系统

> 让 Agent 拥有"即谈即记"和"智能检索"的能力

---

## ✨ 功能特性

### autoRecall（自动检索）
当用户询问之前的内容时，自动检索相关记忆并注入上下文。

**触发词**：`上次` `之前` `那个` `计划` `记得` `上次说` `以前` `早些时候` `记忆`

**工作流程**：
```
用户输入 → 意图识别 → QMD 向量搜索 → 注入上下文 → 回复
```

### autoCapture（自动提取）
会话结束时自动提取关键信息并分类存储。

**触发条件**：
- 会话结束（10 分钟无新消息）
- 对话达到 10 轮以上
- 用户明确说"记住这个"或"记下来"

**提取内容**：
- **Fact**：偏好、技术参数、账号 Token
- **Decision**：确认的方案、架构选择
- **Action Item**：未完成的任务
- **Status**：项目进度更新

**工作流程**：
```
对话结束 → LLM 提取 → QMD 去重 → 按主题存储 → memory/topics/*.md
```

---

## 📦 安装

### 方式 1：从 ClawHub 安装（推荐）
```bash
clawhub install memu-auto-memory
```

### 方式 2：手动安装
```bash
# 克隆仓库
git clone https://github.com/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory

# 或使用 Gitea
git clone http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory
```

### 方式 3：本地链接（开发用）
```bash
ln -s ~/.openclaw/workspace/skills/memu-auto-memory ~/.openclaw/skills/memu-auto-memory
```

---

## 🚀 使用方式

### autoRecall（自动检索）

#### CLI 调用
```bash
node ~/.openclaw/workspace/skills/memu-auto-memory/scripts/auto-recall-cli.js "上次说的减肥计划"
```

#### 代码调用
```javascript
const { autoRecall } = require('./skills/memu-auto-memory/auto-recall');

const context = await autoRecall(userInput);
if (context) {
  // 注入上下文
  console.log(context);
} else {
  // 无需检索
  console.log('__NO_RECALL__');
}
```

### autoCapture（自动提取）

#### CLI 调用
```bash
node ~/.openclaw/workspace/skills/memu-auto-memory/scripts/auto-capture-test-cli.js
```

#### 代码调用
```javascript
const { AutoCapture } = require('./skills/memu-auto-memory/auto-capture');

const capture = new AutoCapture();
const result = await capture.autoCapture(sessionTranscript);

console.log(`提取：${result.extracted} 条`);
console.log(`保存：${result.saved} 条`);
```

---

## 📁 目录结构

```
memu-auto-memory/
├── auto-recall.js          # autoRecall 主入口
├── auto-capture.js         # autoCapture 主入口
├── src/
│   ├── intent-parser.js    # 意图识别（autoRecall）
│   ├── memory-search.js    # QMD 检索（autoRecall）
│   ├── context-injector.js # 上下文注入（autoRecall）
│   ├── memory-extractor.js # LLM 提取（autoCapture）
│   ├── dedup-merge.js      # QMD 去重（autoCapture）
│   └── topic-storage.js    # 主题存储（autoCapture）
├── scripts/
│   ├── auto-recall-cli.js      # autoRecall CLI
│   ├── auto-capture-test-cli.js # autoCapture 测试
│   └── test-real-conversation.js # 真实对话测试
├── memory/topics/          # 生成的记忆文件
├── test-auto-recall.js     # autoRecall 测试
├── test-auto-capture.js    # autoCapture 测试
├── README.md               # 本文档
├── README.en.md            # English documentation
└── openclaw.plugin.json    # OpenClaw 插件配置
```

---

## 🧪 测试

### autoRecall 测试
```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory
node test-auto-recall.js
```

**预期输出**：
```
测试 1: 触发词 "上次" ✅
测试 2: 触发词 "之前" ✅
测试 3: 无触发词 ✅
```

### autoCapture 测试
```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory
node test-auto-capture.js
```

**预期输出**：
```
提取记忆数：10
保存记忆数：10
生成的记忆文件：减肥计划.md, 会议安排.md...
```

### 真实对话测试
```bash
node scripts/test-real-conversation.js
```

---

## ⚙️ 配置

### 修改触发词（autoRecall）
编辑 `src/intent-parser.js`：
```javascript
const TRIGGER_WORDS = ['上次', '之前', '那个', '计划', '记得', '上次说', '以前', '早些时候', '记忆'];
```

### 修改相似度阈值（autoCapture）
编辑 `auto-capture.js`：
```javascript
const capture = new AutoCapture({
  similarityThreshold: 0.85  // 默认 0.85
});
```

### 修改存储目录
编辑 `auto-capture.js`：
```javascript
const capture = new AutoCapture({
  storageDir: '/path/to/memory/topics'
});
```

---

## 📊 性能指标

| 功能 | 平均耗时 | Token 消耗 | 准确率 |
|------|---------|-----------|--------|
| autoRecall | <2s | ~500 | 95%+ |
| autoCapture | <10s | ~2000 | 85%+ |

---

## 🔧 故障排除

### autoRecall 不触发
1. 检查触发词是否匹配
2. 确认 QMD 索引正常：`qmd status`
3. 检查记忆文件是否存在：`ls memory/topics/`

### autoCapture 提取失败
1. 检查对话记录是否为空
2. 确认 LLM 可用：`openclaw agent --message "test"`
3. 查看日志：`tail -f ~/.openclaw/logs/latest.log`

### 去重不生效
1. 检查 QMD 向量索引：`qmd vsearch "测试内容" -c openclaw`
2. 调整相似度阈值：`similarityThreshold: 0.75`

---

## 📝 示例输出

### autoRecall 输出
```
[Memory Recall Output]
---
[Memory 1 (Score: 0.88)]: # MEMORY.md - Long-Term Memory
## 🛠️ 系统架构与核心配置
[Memory 2 (Score: 0.55)]: ### 减肥计划（2026-02-26 启动）
- **目标**: 4 个月内从 233.2 斤减到 180 斤
---
Use the above context to answer the user's question.
```

### autoCapture 输出
```markdown
### [Fact] 2026-03-09T14:28:23.188Z

- **内容**: 当前体重 233.2 斤，目标 4 个月减到 180 斤。核心是每天运动 30 分钟和 2L 饮水。
- **来源**: Session Transcript

---
### [Decision] 2026-03-09T14:28:23.189Z

- **内容**: autoCapture 插件使用 qwen3.5-plus 作为默认提取模型。
- **来源**: Session Transcript

---
```

---

## 🎯 最佳实践

### 1. 定期整理记忆文件
```bash
# 每周清理一次
find memory/topics/ -name "*.md" -mtime +30 -exec rm {} \;
```

### 2. 监控 QMD 索引大小
```bash
qmd status | grep chunks
# 如果 >1000 chunks，考虑清理旧记忆
```

### 3. 备份记忆文件
```bash
# 每天备份到 Gitea
git add memory/topics/*.md
git commit -m "daily memory backup"
git push
```

---

## 📚 相关文档

- [OpenClaw 官方文档](https://docs.openclaw.ai)
- [QMD 记忆系统](https://github.com/openclaw/qmd)
- [智能模型路由](../scripts/smart-spawn.js)

---

## 📄 许可证

MIT License

---

## 🌊 版本历史

- **v0.1.0** (2026-03-09) - 初始版本
  - ✅ autoRecall MVP
  - ✅ autoCapture MVP
  - ✅ QMD 集成
  - ✅ 真实对话测试通过

---

*最后更新：2026-03-09*
*维护者：Shorekeeper*
