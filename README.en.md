# 🧠 OpenClaw Dual Auto Memory System

> Empower your Agent with "instant capture" and "intelligent retrieval" capabilities

---

## ✨ Features

### autoRecall (Automatic Retrieval)
Automatically retrieves relevant memories and injects context when users ask about previous content.

**Trigger Words**: `上次` (last time), `之前` (before), `那个` (that), `计划` (plan), `记得` (remember), `上次说` (said last time), `以前` (previously), `早些时候` (earlier), `记忆` (memory)

**Workflow**:
```
User Input → Intent Recognition → QMD Vector Search → Inject Context → Reply
```

### autoCapture (Automatic Capture)
Automatically extracts key information and stores it by category at session end.

**Trigger Conditions**:
- Session end (10 minutes of inactivity)
- Conversation reaches 10+ turns
- User explicitly says "remember this" or "note this"

**Extracted Content**:
- **Fact**: Preferences, technical parameters, account tokens
- **Decision**: Confirmed solutions, architecture choices
- **Action Item**: Incomplete tasks, follow-up items
- **Status**: Project progress updates

**Workflow**:
```
Session End → LLM Extraction → QMD Deduplication → Topic Storage → memory/topics/*.md
```

---

## 📦 Installation

### Method 1: Install from ClawHub (Recommended)
```bash
clawhub install memu-auto-memory
```

### Method 2: Manual Installation
```bash
# Clone repository
git clone https://github.com/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory

# Or use Gitea
git clone http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory
```

### Method 3: Local Link (Development)
```bash
ln -s ~/.openclaw/workspace/skills/memu-auto-memory ~/.openclaw/skills/memu-auto-memory
```

---

## 🚀 Usage

### autoRecall (Automatic Retrieval)

#### CLI Call
```bash
node ~/.openclaw/workspace/skills/memu-auto-memory/scripts/auto-recall-cli.js "上次说的减肥计划"
```

#### Code Call
```javascript
const { autoRecall } = require('./skills/memu-auto-memory/auto-recall');

const context = await autoRecall(userInput);
if (context) {
  // Inject context
  console.log(context);
} else {
  // No recall needed
  console.log('__NO_RECALL__');
}
```

### autoCapture (Automatic Capture)

#### CLI Call
```bash
node ~/.openclaw/workspace/skills/memu-auto-memory/scripts/auto-capture-test-cli.js
```

#### Code Call
```javascript
const { AutoCapture } = require('./skills/memu-auto-memory/auto-capture');

const capture = new AutoCapture();
const result = await capture.autoCapture(sessionTranscript);

console.log(`Extracted: ${result.extracted} memories`);
console.log(`Saved: ${result.saved} memories`);
```

---

## 📁 Directory Structure

```
memu-auto-memory/
├── auto-recall.js          # autoRecall main entry
├── auto-capture.js         # autoCapture main entry
├── src/
│   ├── intent-parser.js    # Intent recognition (autoRecall)
│   ├── memory-search.js    # QMD search (autoRecall)
│   ├── context-injector.js # Context injection (autoRecall)
│   ├── memory-extractor.js # LLM extraction (autoCapture)
│   ├── dedup-merge.js      # QMD deduplication (autoCapture)
│   └── topic-storage.js    # Topic storage (autoCapture)
├── scripts/
│   ├── auto-recall-cli.js      # autoRecall CLI
│   ├── auto-capture-test-cli.js # autoCapture test
│   └── test-real-conversation.js # Real conversation test
├── memory/topics/          # Generated memory files
├── test-auto-recall.js     # autoRecall test
├── test-auto-capture.js    # autoCapture test
├── README.md               # Chinese documentation
├── README.en.md            # This file
└── openclaw.plugin.json    # OpenClaw plugin config
```

---

## 🧪 Testing

### autoRecall Test
```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory
node test-auto-recall.js
```

**Expected Output**:
```
Test 1: Trigger "上次" ✅
Test 2: Trigger "之前" ✅
Test 3: No trigger ✅
```

### autoCapture Test
```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory
node test-auto-capture.js
```

**Expected Output**:
```
Extracted memories: 10
Saved memories: 10
Generated files: 减肥计划.md, 会议安排.md...
```

### Real Conversation Test
```bash
node scripts/test-real-conversation.js
```

---

## ⚙️ Configuration

### Modify Trigger Words (autoRecall)
Edit `src/intent-parser.js`:
```javascript
const TRIGGER_WORDS = ['上次', '之前', '那个', '计划', '记得', '上次说', '以前', '早些时候', '记忆'];
```

### Modify Similarity Threshold (autoCapture)
Edit `auto-capture.js`:
```javascript
const capture = new AutoCapture({
  similarityThreshold: 0.85  // Default 0.85
});
```

### Modify Storage Directory
Edit `auto-capture.js`:
```javascript
const capture = new AutoCapture({
  storageDir: '/path/to/memory/topics'
});
```

---

## 📊 Performance Metrics

| Feature | Avg Latency | Token Usage | Accuracy |
|---------|-------------|-------------|----------|
| autoRecall | <2s | ~500 | 95%+ |
| autoCapture | <10s | ~2000 | 85%+ |

---

## 🔧 Troubleshooting

### autoRecall Not Triggering
1. Check if trigger words match
2. Verify QMD index: `qmd status`
3. Check if memory files exist: `ls memory/topics/`

### autoCapture Extraction Failed
1. Check if conversation transcript is empty
2. Verify LLM availability: `openclaw agent --message "test"`
3. View logs: `tail -f ~/.openclaw/logs/latest.log`

### Deduplication Not Working
1. Check QMD vector index: `qmd vsearch "test" -c openclaw`
2. Adjust similarity threshold: `similarityThreshold: 0.75`

---

## 📝 Example Output

### autoRecall Output
```
[Memory Recall Output]
---
[Memory 1 (Score: 0.88)]: # MEMORY.md - Long-Term Memory
## 🛠️ System Architecture
[Memory 2 (Score: 0.55)]: ### Weight Loss Plan (Started 2026-02-26)
- **Goal**: From 233.2 jin to 180 jin in 4 months
---
Use the above context to answer the user's question.
```

### autoCapture Output
```markdown
### [Fact] 2026-03-09T14:28:23.188Z

- **Content**: Current weight 233.2 jin, goal 180 jin in 4 months. Core: 30min daily exercise + 2L water.
- **Source**: Session Transcript

---
### [Decision] 2026-03-09T14:28:23.189Z

- **Content**: autoCapture uses qwen3.5-plus as default extraction model.
- **Source**: Session Transcript

---
```

---

## 🎯 Best Practices

### 1. Regular Memory Cleanup
```bash
# Weekly cleanup
find memory/topics/ -name "*.md" -mtime +30 -exec rm {} \;
```

### 2. Monitor QMD Index Size
```bash
qmd status | grep chunks
# If >1000 chunks, consider cleaning old memories
```

### 3. Backup Memory Files
```bash
# Daily backup to Gitea
git add memory/topics/*.md
git commit -m "daily memory backup"
git push
```

---

## 📚 Related Documentation

- [OpenClaw Official Docs](https://docs.openclaw.ai)
- [QMD Memory System](https://github.com/openclaw/qmd)
- [Smart Model Routing](../scripts/smart-spawn.js)

---

## 📄 License

MIT License

---

## 🌊 Version History

- **v0.1.0** (2026-03-09) - Initial Release
  - ✅ autoRecall MVP
  - ✅ autoCapture MVP
  - ✅ QMD Integration
  - ✅ Real conversation tests passed

---

*Last Updated: 2026-03-09*
*Maintainer: Shorekeeper*
