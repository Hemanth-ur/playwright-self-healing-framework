function getStrategies(page, name) {
  return [
    () => page.getByRole('button', { name: new RegExp(name, 'i') }),
    () => page.getByText(new RegExp(name, 'i')),
    () => page.locator(`[placeholder*="${name}"]`),
    () => page.locator(`[aria-label*="${name}"]`),
    () => page.locator(`[id*="${name}"]`)
  ];
}

module.exports = { getStrategies };