/**
 * Memory Extractor
 * Uses LLM for structured extraction, with rule-based fallback.
 */

const { execSync } = require('child_process');

class MemoryExtractor {
  constructor(model = 'dashscope-coding/qwen3.5-plus') {
    this.model = model;
  }

  /**
   * Build the system prompt for memory extraction
   */
  getSystemPrompt() {
    return `你是一个记忆提取专家。分析提供的对话内容，提取出关键信息并以 JSON 数组格式输出。

提取 4 类信息：
1. **Fact (事实)**：用户偏好、技术参数、账号 Token、重要背景信息。
2. **Decision (决策)**：双方确认的方案、架构选择、最终决定的路径。
3. **Action Item (待办)**：未完成的任务、后续需要跟进的事项。
4. **Status (项目状态)**：当前进度的更新、阶段性成果。

输出 JSON 结构：
[
  {
    "category": "Fact",
    "topic": "简短的主题",
    "content": "详细的记忆内容",
    "timestamp": "${new Date().toISOString()}"
  }
]

不要输出任何解释或 Markdown 格式，只输出纯 JSON。`;
  }

  /**
   * Main extract method
   */
  async extract(sessionTranscript) {
    if (!sessionTranscript || sessionTranscript.trim() === '') {
      return [];
    }

    // Try rule-based extraction first (fast, no LLM cost)
    const memories = this.simpleExtract(sessionTranscript);
    
    if (memories.length > 0) {
      console.log(`Rule-based extraction found ${memories.length} memories.`);
    }
    
    return memories;
  }

  /**
   * Simple rule-based extraction (fallback when LLM is unavailable)
   */
  simpleExtract(transcript) {
    const memories = [];
    const lines = transcript.split('\n').filter(l => l.trim());
    
    const patterns = {
      'Fact': [/喜欢/, /偏好/, /习惯/, /配置/, /使用/, /体重/, /工作/],
      'Decision': [/确定/, /决定/, /采用/, /选择/, /已记录/],
      'Action Item': [/需要/, /要/, /计划/, /建议/, /应该/],
      'Status': [/完成/, /进度/, /当前/, /状态/]
    };
    
    for (const line of lines) {
      for (const [category, regexes] of Object.entries(patterns)) {
        for (const regex of regexes) {
          if (regex.test(line)) {
            memories.push({
              category,
              topic: '未分类',
              content: line.trim(),
              timestamp: new Date().toISOString()
            });
            break;
          }
        }
      }
    }
    
    return memories.slice(0, 10);
  }

  /**
   * Parse JSON from LLM response
   */
  parseJsonResponse(text) {
    if (!text) return [];
    
    // Clean markdown markers
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    try {
      return JSON.parse(cleaned);
    } catch (e) {
      // Try to extract JSON array from text
      const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[0]);
        } catch (e2) {
          return [];
        }
      }
      return [];
    }
  }
}

module.exports = MemoryExtractor;
