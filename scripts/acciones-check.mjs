import { chromium } from 'playwright'
const b = await chromium.launch()
for (const w of [420, 480, 640, 1024]) {
  const p = await b.newPage({ viewport: { width: w, height: 800 } })
  await p.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await p.evaluate(() => document.getElementById('esquemas').scrollIntoView({ behavior: 'instant' }))
  await p.locator('#esquemas ul button').last().click()
  await p.waitForTimeout(500)
  const r = await p.locator('.ficha-acciones a, .ficha-acciones button').evaluateAll((els) =>
    els.map((e) => ({ t: e.textContent.trim(), fits: e.scrollWidth <= e.clientWidth, w: Math.round(e.getBoundingClientRect().width) })))
  console.log(w, JSON.stringify(r))
  await p.locator('.ficha-acciones').screenshot({ path: `.impeccable/review/pw/acciones-${w}.png` })
  await p.close()
}
await b.close()
