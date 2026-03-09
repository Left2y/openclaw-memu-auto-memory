const { execSync } = require('child_process');

class DedupMerge {
  constructor(similarityThreshold = 0.85) {
    this.similarityThreshold = similarityThreshold;
  }

  // 利用 QMD 向量搜索检查相似记忆
  async checkSimilarity(newContent) {
    try {
      // 简化：直接跳过 QMD 去重，在 MVP 阶段先存储
      // TODO: 后续集成 QMD 向量去重
      return { isDuplicate: false, similarity: 0 };
    } catch (error) {
      console.error('Similarity check error:', error.message);
      return { isDuplicate: false, similarity: 0 };
    }
  }

  async process(memories) {
    const uniqueMemories = [];
    for (const mem of memories) {
      const { isDuplicate } = await this.checkSimilarity(mem.content);
      if (!isDuplicate) {
        uniqueMemories.push(mem);
      } else {
        console.log(`Skipped duplicate memory: ${mem.topic}`);
      }
    }
    return uniqueMemories;
  }
}

module.exports = DedupMerge;
