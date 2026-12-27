const { test, expect } = require('@playwright/test')
const path = require('path')

test('upload and remove a file', async ({ page }) => {
  await page.goto('http://localhost:8080/ShopPractice.html')
  const upload = page.locator('#fileUpload')
  const file = path.join(__dirname, '..', 'Test-Files', 'sample.pdf')

  // Upload the file
  await upload.setInputFiles(file)
  await expect(upload).toHaveValue(/sample\.pdf$/)

  // Remove the file
  await upload.setInputFiles([])          // TODO 1
  await expect(upload).toHaveValue('')    // TODO 2
})