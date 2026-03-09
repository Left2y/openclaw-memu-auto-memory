/**
 * autoRecall MVP Main Entry
 * Integrates parsing, searching, and formatting.
 * 
 * OpenClaw Plugin Interface:
 * - preMessageHook: Called before processing user input
 */

const { parseIntent } = require('./src/intent-parser');
const { searchMemory } = require('./src/memory-search');
const { injectContext } = require('./src/context-injector');

/**
 * Main autoRecall function.
 * @param {string} userInput 
 * @returns {Promise<string>} - The injected context block if recall triggered.
 */
async function autoRecall(userInput) {
  // 1. Parse intent
  const { shouldRecall, query } = await parseIntent(userInput);
  if (!shouldRecall) return null;

  // 2. Search memories
  const memories = await searchMemory(query);
  if (memories.length === 0) return null;

  // 3. Inject context
  const context = injectContext(memories);
  return context;
}

/**
 * OpenClaw Plugin Hook: preMessage
 * Called before OpenClaw processes user input.
 * @param {Object} event - OpenClaw event object
 * @param {string} event.message - User input message
 * @returns {Promise<Object>} - Modified event or null
 */
async function preMessageHook(event) {
  const userInput = event.message;
  if (!userInput) return null;

  const context = await autoRecall(userInput);
  if (context) {
    // Prepend memory context to user message
    return {
      ...event,
      message: `${context}\n\n${userInput}`,
      _autoRecallInjected: true
    };
  }

  return null;
}

/**
 * OpenClaw Plugin Hook: getCapabilities
 * @returns {Array<string>} - List of supported hooks
 */
function getCapabilities() {
  return ['preMessageHook'];
}

// 4. Test function (Optional: for standalone testing)
async function test() {
  const inputs = [
    '上次我说的那个计划是什么？',
    '今天天气不错。',
    '记得我之前提到的 UI 设计项目吗？'
  ];

  for (const input of inputs) {
    console.log(`[Input]: ${input}`);
    const result = await autoRecall(input);
    if (result) {
      console.log(`[Recall Result]:\n${result}`);
    } else {
      console.log(`[Recall Result]: No recall triggered.`);
    }
    console.log('---');
  }
}

// Run test if this script is executed directly
if (require.main === module) {
  test();
}

// Export for OpenClaw plugin system
module.exports = {
  autoRecall,
  preMessageHook,
  getCapabilities
};
