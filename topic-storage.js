const fs = require('fs');
const path = require('path');

class TopicStorage {
  constructor(baseDir = path.join(__dirname, 'memory/topics')) {
    this.baseDir = baseDir;
    if (!fs.existsSync(this.baseDir)) {
      fs.mkdirSync(this.baseDir, { recursive: true });
    }
  }

  // 按主题存储到 memory/topics/*.md
  async save(memories) {
    for (const mem of memories) {
      const topicFile = path.join(this.baseDir, `${this.sanitizeFilename(mem.topic)}.md`);
      
      const content = `### [${mem.category}] ${mem.timestamp}\n\n- **内容**: ${mem.content}\n- **来源**: Session Transcript\n\n---\n`;
      
      try {
        fs.appendFileSync(topicFile, content);
        console.log(`Saved memory to ${topicFile}`);
      } catch (error) {
        console.error(`Error saving topic ${mem.topic}:`, error);
      }
    }
  }

  // 移除非法文件名字符
  sanitizeFilename(name) {
    return name.replace(/[<>:"/\\|?*]/g, '_').trim() || 'unknown';
  }
}

module.exports = TopicStorage;
