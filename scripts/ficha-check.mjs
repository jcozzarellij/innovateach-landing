import { chromium } from 'playwright'
const b = await chromium.launch()
for (const [n, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
  const p = await b.newPage({ viewport: vp })
  await p.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await p.evaluate(() => document.getElementById('esquemas').scrollIntoView({ behavior: 'instant' }))
  await p.waitForTimeout(400)
  await p.screenshot({ path: `.impeccable/review/pw/${n}-lista.png` })
  await p.locator('#esquemas ul button').nth(2).click()
  await p.waitForTimeout(500)
  await p.screenshot({ path: `.impeccable/review/pw/${n}-ficha-a.png` })
  await p.locator('.ficha').evaluate((el) => (el.scrollTop = 900))
  await p.waitForTimeout(200)
  await p.screenshot({ path: `.impeccable/review/pw/${n}-ficha-b.png` })
  await p.locator('.ficha').evaluate((el) => (el.scrollTop = 99999))
  await p.waitForTimeout(200)
  await p.screenshot({ path: `.impeccable/review/pw/${n}-ficha-c.png` })
  if (n === 'mob') {
    await p.evaluate(() => document.body.classList.add('print-ficha'))
    await p.pdf({ path: '.impeccable/review/pw/ficha.pdf', printBackground: true })
  }
  await p.close()
}
await b.close()
