const MemoryExtractor = require('./memory-extractor');
const DedupMerge = require('./dedup-merge');
const TopicStorage = require('./topic-storage');

class AutoCapture {
  constructor(options = {}) {
    this.extractor = new MemoryExtractor(options.model || 'dashscope-coding/qwen3.5-plus');
    this.deduper = new DedupMerge(options.similarityThreshold || 0.85);
    this.storage = new TopicStorage(options.storageDir);
  }

  // 完整流程：提取 → 去重 → 存储
  async autoCapture(sessionTranscript) {
    if (!sessionTranscript) return { success: false, reason: 'No transcript provided' };

    console.log('--- Starting memory auto-capture ---');
    
    // 1. 提取
    const extractedMemories = await this.extractor.extract(sessionTranscript);
    if (!extractedMemories || extractedMemories.length === 0) {
      console.log('No memories extracted from session.');
      return { success: true, count: 0 };
    }
    
    console.log(`Extracted ${extractedMemories.length} potential memories.`);

    // 2. 去重（此处在 MVP 版本中简化处理，或在将来由 QMD 检索实现真正的逻辑）
    // 为了代码逻辑完整，调用 deduper
    const uniqueMemories = await this.deduper.process(extractedMemories);
    
    // 3. 存储
    if (uniqueMemories.length > 0) {
      await this.storage.save(uniqueMemories);
      console.log(`Saved ${uniqueMemories.length} new memories.`);
    }

    return { 
      success: true, 
      extracted: extractedMemories.length, 
      saved: uniqueMemories.length 
    };
  }
}

module.exports = { AutoCapture };
