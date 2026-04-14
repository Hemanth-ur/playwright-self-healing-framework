const { getStrategies } = require('./locatorStrategies');
const { scoreLocator } = require('./scoringEngine');
const { trackHeal } = require('../reporting/reportManager');
const fs = require('fs');
const path = require('path');

const memoryPath = path.join(__dirname, 'locatorMemory.json');

function loadMemory() {
  if (!fs.existsSync(memoryPath)) return {};
  return JSON.parse(fs.readFileSync(memoryPath));
}

function saveMemory(memory) {
  fs.writeFileSync(memoryPath, JSON.stringify(memory, null, 2));
}

async function findBestLocator(page, name, originalLocator) {
  // ✅ Step 1: Try original locator
  try {
    if (await originalLocator.first().isVisible()) {
      return originalLocator;
    }
  } catch {}

  console.log(`🔥 Healing triggered → ${name}`);

  // ✅ Step 2: Try memory
  const memory = loadMemory();

  if (memory[name]) {
    try {
      const memLocator = page.locator(memory[name]);

      if (await memLocator.first().isVisible()) {
        console.log(`⚡ Using memory for ${name}`);
        return memLocator;
      }
    } catch {}
  }

  // ✅ Step 3: Try strategies
  const strategies = getStrategies(page, name);

  let bestMatch = null;
  let bestScore = 0;

  for (const strategy of strategies) {
    try {
      const locator = await strategy();

      if (await locator.first().isVisible()) {
        const score = await scoreLocator(locator);

        if (score > bestScore) {
          bestScore = score;
          bestMatch = locator;
        }
      }
    } catch {}
  }

  // ✅ Step 4: If found → save memory + return
  if (bestMatch) {
    console.log(`🧠 Healed: ${name} (score: ${bestScore})`);

    try {
      //const selector = bestMatch.toString();
      const selector = bestMatch._selector;
      memory[name] = selector;
      saveMemory(memory);

      console.log(`💾 Saved locator for ${name}`);
    } catch (e) {
      console.log("⚠️ Failed to save memory:", e.message);
    }

    trackHeal(name);
    return bestMatch;
  }

  // ❌ Step 5: Fail
  throw new Error(`❌ Element not found even after healing: ${name}`);
}

module.exports = { findBestLocator };