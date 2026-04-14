const { findBestLocator } = require('../framework/core/healingEngine');

async function getElement(page, name, selector) {
  return await findBestLocator(page, name, page.locator(selector));
}

module.exports = { getElement };