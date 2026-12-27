const { test, expect } = require('@playwright/test')

test('select two rows in the table', async ({ page }) => {
  await page.goto('http://localhost:8080/ShopPractice.html')
  const rows = page.locator('#valueTable tr')

  // Row 1
  const mainRow = rows.filter({ hasText: 'ShopPractice Main' })
  await mainRow.getByRole('checkbox').check()
  await expect(mainRow.getByRole('checkbox')).toBeChecked()

  // Row 2
  const apiRow = rows.filter({ hasText: 'Rudra Store API' })
  await apiRow.getByRole('checkbox').check()
  await expect(apiRow.getByRole('checkbox')).toBeChecked()
})
