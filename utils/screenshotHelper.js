const fs = require('fs');

async function captureScreenshot(page, testName) {
  const path = `screenshots/${testName}.png`;

  if (!fs.existsSync('screenshots')) {
    fs.mkdirSync('screenshots');
  }

  await page.screenshot({ path });

  return path;
}

module.exports = { captureScreenshot };