async function scoreLocator(locator) {
  let score = 0;

  try {
    if (await locator.first().isVisible()) score += 5;
    if (await locator.first().isEnabled()) score += 3;

    const text = await locator.first().innerText().catch(() => '');
    if (text) score += 2;
  } catch {}

  return score;
}

module.exports = { scoreLocator };