// Revisión visual con Playwright: capturas por sección en escritorio y móvil,
// más el panel de un esquema abierto y el menú móvil.
// Uso: node scripts/capturas.mjs [url]  (por defecto http://127.0.0.1:5173)
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://127.0.0.1:5173'
const out = '.impeccable/review/pw'
await mkdir(out, { recursive: true })

const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 820, height: 1180 },
  mobile: { width: 390, height: 844 },
  small: { width: 360, height: 740 },
}
const sections = ['inicio', 'nosotros', 'esquemas', 'proceso', 'contacto']

const browser = await chromium.launch()
const report = []

for (const [name, viewport] of Object.entries(viewports)) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2200) // deja terminar la animación de la ruta

  // Desbordes horizontales
  const overflow = await page.evaluate(() => {
    const w = document.documentElement.clientWidth
    return [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        if (cs.position === 'fixed' || el.closest('[aria-hidden="true"]')) return false
        return r.width > 0 && (r.right > w + 1 || r.left < -1)
      })
      .slice(0, 8)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`)
  })
  report.push({ viewport: name, docScrollWidth: await page.evaluate(() => document.documentElement.scrollWidth), overflow })

  for (const id of sections) {
    await page.evaluate((id) => {
      const el = document.getElementById(id)
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (id === 'inicio' ? 0 : 0), behavior: 'instant' })
    }, id)
    await page.waitForTimeout(450)
    await page.screenshot({ path: `${out}/${name}-${id}.png` })
  }

  // Ficha de esquema
  await page.evaluate(() => document.getElementById('esquemas').scrollIntoView({ behavior: 'instant' }))
  await page.locator('#esquemas ul button').first().click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/${name}-ficha.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // Menú móvil
  if (viewport.width < 1024) {
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${out}/${name}-menu.png` })
    await page.keyboard.press('Escape')
  }
  await page.close()
}

await browser.close()
console.log(JSON.stringify(report, null, 2))
