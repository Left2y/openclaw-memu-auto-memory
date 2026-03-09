/**
 * Memory Search Module
 * Calls the existing QMD CLI to fetch relevant memories.
 * Uses `qmd query openclaw --limit 5` (hybrid search).
 */

const { execSync } = require('child_process');

const QMD_PATH = 'qmd'; // Updated to use system PATH
const COLLECTION = 'openclaw';
const THRESHOLD = 0.5; // Lowered threshold slightly for MVP matching

/**
 * Searches the QMD index for relevant memories.
 * @param {string} query 
 * @returns {Array<{text: string, score: number}>}
 */
function searchMemory(query) {
  if (!query) return [];

  try {
    // 1. Run the qmd query command (JSON output preferred)
    // Updated qmd syntax based on help: qmd query <query> --json -c <collection> -n 5
    const cmd = `${QMD_PATH} query "${query}" --json -c ${COLLECTION} -n 5`;
    const output = execSync(cmd, { encoding: 'utf8' });
    
    // QMD returns a JSON array of results: [{docid, score, context, ...}]
    const results = JSON.parse(output);
    
    // 2. Filter by threshold and limit
    const filtered = results
      .filter(res => res.score >= THRESHOLD)
      .map(res => ({
        text: res.context || res.snippet || res.text, // Handle potential field names
        score: res.score
      }))
      .slice(0, 3);
      
    return filtered;
  } catch (error) {
    console.error('[Memory Search Error]:', error.message);
    return [];
  }
}

module.exports = { searchMemory };
