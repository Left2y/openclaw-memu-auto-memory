#!/usr/bin/env node
/**
 * AutoCapture CLI - Run memory extraction from command line
 * This script is designed to be called via `openclaw agent --local` or similar
 */

const MemoryExtractor = require('./memory-extractor');
const DedupMerge = require('./dedup-merge');
const TopicStorage = require('./topic-storage');
const fs = require('fs');
const path = require('path');

async function main() {
  // Read transcript from stdin or file argument
  let transcript = '';
  
  if (process.argv.length > 2) {
    // File argument provided
    const filePath = process.argv[2];
    transcript = fs.readFileSync(filePath, 'utf-8');
  } else {
    // Read from stdin
    transcript = fs.readFileSync(0, 'utf-8').toString();
  }

  if (!transcript || transcript.trim() === '') {
    console.log(JSON.stringify({ success: true, count: 0, reason: 'No transcript' }));
    process.exit(0);
  }

  console.error('--- Starting memory auto-capture ---');
  
  const extractor = new MemoryExtractor();
  const deduper = new DedupMerge(0.85);
  const storageDir = path.join(__dirname, 'memory/topics');
  
  // Ensure storage directory exists
  if (!fs.existsSync(storageDir)) {
    fs.mkdirSync(storageDir, { recursive: true });
  }
  
  const storage = new TopicStorage(storageDir);

  // 1. Extract memories (use simple extraction for now)
  console.error('Extracting memories from transcript...');
  const extractedMemories = extractor.simpleExtract(transcript);
  
  if (extractedMemories.length === 0) {
    console.error('No memories extracted.');
    console.log(JSON.stringify({ success: true, count: 0 }));
    process.exit(0);
  }
  
  console.error(`Extracted ${extractedMemories.length} potential memories.`);

  // 2. Deduplicate
  console.error('Deduplicating memories...');
  const uniqueMemories = await deduper.process(extractedMemories);
  
  // 3. Store
  if (uniqueMemories.length > 0) {
    await storage.save(uniqueMemories);
    console.error(`Saved ${uniqueMemories.length} new memories.`);
  }

  console.log(JSON.stringify({ 
    success: true, 
    extracted: extractedMemories.length, 
    saved: uniqueMemories.length 
  }));
}

main().catch(err => {
  console.error('AutoCapture error:', err.message);
  console.log(JSON.stringify({ success: false, error: err.message }));
  process.exit(1);
});
