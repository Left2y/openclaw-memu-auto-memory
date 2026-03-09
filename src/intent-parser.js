/**
 * Intent Parser for autoRecall
 * Uses a heuristic check + T1 model fallback to determine if recall is needed.
 */

const TRIGGER_WORDS = ['上次', '之前', '那个', '计划', '记得', '上次说', '以前', '早些时候', '记忆'];

/**
 * Parses user input to decide if memory recall is necessary.
 * @param {string} userInput 
 * @returns {Promise<{shouldRecall: boolean, query: string}>}
 */
async function parseIntent(userInput) {
  // 1. Fast heuristic check
  const hasTrigger = TRIGGER_WORDS.some(word => userInput.includes(word));
  
  // 2. T1 Model Check (Simulated for MVP - in OpenClaw this would be a gemini-3-flash-preview call)
  // For the MVP logic, if it has a trigger word, we definitely search.
  // If no trigger, we might still want to search if the LLM thinks it's contextual.
  
  if (hasTrigger) {
    return {
      shouldRecall: true,
      query: userInput // Use full input as query for hybrid search
    };
  }

  // Fallback: For MVP, we only trigger on keywords to save tokens/latency
  return {
    shouldRecall: false,
    query: ''
  };
}

module.exports = { parseIntent };
