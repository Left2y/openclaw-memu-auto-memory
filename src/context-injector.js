/**
 * Context Injector for autoRecall
 * Formats memory results for the LLM.
 */

/**
 * Formats memory results for injection.
 * @param {Array<{text: string, score: number}>} memories 
 * @returns {string}
 */
function injectContext(memories) {
  if (memories.length === 0) return '';
  
  const recallBlocks = memories.map((res, idx) => {
    return `[Memory ${idx + 1} (Score: ${res.score.toFixed(2)})]: ${res.text}`;
  });

  return `
[Memory Recall Output]
---
${recallBlocks.join('\n\n')}
---
Use the above context to answer the user's question.
  `.trim();
}

module.exports = { injectContext };
