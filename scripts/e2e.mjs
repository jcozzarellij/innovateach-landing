// Prueba funcional completa de la landing con Playwright.
// Uso: node scripts/e2e.mjs [url] [--headed]
import { chromium } from 'playwright'

const url = process.argv.find((a) => a.startsWith('http')) ?? 'http://127.0.0.1:5173'
const headed = process.argv.includes('--headed')
const results = []
const ok = (name, cond, extra = '') => results.push({ name, pass: !!cond, extra })

const browser = await chromium.launch({ headless: !headed, slowMo: headed ? 120 : 0 })

/* ───────────────────────── Escritorio ───────────────────────── */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    window.__printed = 0
    window.print = () => { window.__printed++ }
  })
  await page.goto(url, { waitUntil: 'networkidle' })

  ok('Título del documento', (await page.title()).includes('INNOVATEACH'))
  ok('H1 visible', await page.getByRole('heading', { level: 1, name: 'Certificación de competencias laborales' }).isVisible())
  const hero = await page.locator('#inicio').boundingBox()
  ok('Hero cubre el primer pantallazo', hero.height >= 900, `${hero.height}px`)

  const body = await page.locator('body').innerText()
  ok('Texto legal: "OEC en proceso de reconocimiento"', body.includes('OEC en proceso de reconocimiento') || body.includes('OEC EN PROCESO DE RECONOCIMIENTO'))
  ok('Texto legal: "Esquemas solicitados"', /esquemas solicitados/i.test(body))
  ok('No afirma estar reconocido', !/reconocido por el Ministerio/i.test(body))
  ok('Sin marcadores "Por publicar"', !/por publicar/i.test(body))

  ok('Barra oscura sobre el hero', (await page.locator('header').getAttribute('data-glass')) === 'dark')

  // Navegación del menú + barra adaptable + scrollspy
  for (const [label, id, surface] of [
    ['Nosotros', 'nosotros', 'light'],
    ['Esquemas', 'esquemas', 'light'],
    ['Proceso de certificación', 'proceso', 'dark'],
    ['Contacto', 'contacto', 'light'],
  ]) {
    await page.locator('header nav[aria-label="Principal"]').getByRole('link', { name: label }).click()
    await page.waitForTimeout(1100)
    const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)
    ok(`Menú → ${label} lleva a la sección`, Math.abs(top) < 140, `top=${Math.round(top)}`)
    ok(`Barra ${surface === 'light' ? 'clara' : 'oscura'} en ${label}`, (await page.locator('header').getAttribute('data-glass')) === surface)
    const current = await page.locator('header nav[aria-label="Principal"] a[aria-current="true"]').allInnerTexts()
    ok(`Scrollspy marca ${label}`, current.map((t) => t.toLowerCase()).includes(label.toLowerCase()), current.join(','))
  }

  // CTAs del hero
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await page.locator('#cta-esquemas').click()
  await page.waitForTimeout(1000)
  ok('CTA "Conocer los esquemas"', Math.abs(await page.locator('#esquemas').evaluate((el) => el.getBoundingClientRect().top)) < 140)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await page.getByRole('link', { name: 'Ver el proceso' }).click()
  await page.waitForTimeout(1000)
  ok('CTA "Ver el proceso"', Math.abs(await page.locator('#proceso').evaluate((el) => el.getBoundingClientRect().top)) < 140)

  // Estaciones de la ruta
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(2200)
  const stations = page.locator('#inicio nav[aria-label="Los 8 pasos de la certificación"]:visible a')
  ok('Ruta con 8 estaciones', (await stations.count()) === 8)
  await stations.nth(5).click()
  await page.waitForTimeout(1000)
  const paso6 = await page.locator('#paso-6').evaluate((el) => el.getBoundingClientRect().top)
  ok('Estación 6 lleva al paso 6', paso6 > 0 && paso6 < 400, `top=${Math.round(paso6)}`)
  ok('Proceso tiene 8 pasos', (await page.locator('#proceso ol > li').count()) === 8)
  ok('Umbrales de evaluación en Examinación', (await page.locator('#paso-4').innerText()).includes('70 %'))

  // Las 6 fichas
  const esquemas = page.locator('#esquemas ul > li > button')
  ok('6 esquemas listados', (await esquemas.count()) === 6)
  for (let i = 0; i < 6; i++) {
    await page.locator('#esquemas').scrollIntoViewIfNeeded()
    const nombre = (await esquemas.nth(i).locator('span.font-display').first().innerText()).trim()
    await esquemas.nth(i).click()
    const sheet = page.getByRole('dialog')
    await sheet.waitFor()
    const titulo = (await sheet.getByRole('heading', { level: 2 }).first().innerText()).trim()
    ok(`Ficha ${i + 1}: abre "${nombre.slice(0, 32)}…"`, titulo === nombre)
    const txt = await sheet.innerText()
    for (const s of ['Alcance', 'Competencias que se evaluarán', 'Prerrequisitos', 'Documentos habilitantes', 'Evaluación y resultado', 'Lugar de evaluación', 'CÓDIGO', 'VIGENCIA']) {
      if (!new RegExp(s, 'i').test(txt)) ok(`Ficha ${i + 1}: contiene ${s}`, false)
    }
    ok(`Ficha ${i + 1}: todas las secciones`, ['Alcance', 'Competencias', 'Prerrequisitos', 'Documentos', 'Evaluación', 'Lugar'].every((s) => txt.includes(s)))
    const wa = await sheet.getByRole('link', { name: 'Solicitar certificación' }).getAttribute('href')
    ok(`Ficha ${i + 1}: WhatsApp con esquema`, wa.startsWith('https://wa.me/593989078026') && decodeURIComponent(wa).includes(nombre))
    const before = await page.evaluate(() => window.__printed)
    await sheet.getByRole('button', { name: 'Descargar requisitos' }).click()
    ok(`Ficha ${i + 1}: "Descargar requisitos" imprime`, (await page.evaluate(() => window.__printed)) === before + 1)
    await page.evaluate(() => document.body.classList.remove('print-ficha'))
    if (i === 5) {
      await sheet.getByRole('link', { name: 'Contactar al OEC' }).click()
      await page.waitForTimeout(1200)
      ok('"Contactar al OEC" cierra y va a Contacto', !(await sheet.isVisible()) && Math.abs(await page.locator('#contacto').evaluate((el) => el.getBoundingClientRect().top)) < 160)
    } else {
      await page.keyboard.press('Escape')
      await sheet.waitFor({ state: 'hidden' })
      const focused = await page.evaluate(() => document.activeElement?.closest('#esquemas li') !== null)
      ok(`Ficha ${i + 1}: Escape cierra y devuelve el foco`, focused)
    }
  }

  // Contacto
  const c = page.locator('#contacto')
  ok('Teléfono (tel:)', (await c.getByRole('link', { name: 'Llamar' }).getAttribute('href')) === 'tel:+593989078026')
  ok('Correo (mailto:)', (await c.getByRole('link', { name: 'Escribir', exact: true }).getAttribute('href')).startsWith('mailto:marlaluzuriaga@hotmail.com'))
  ok('Cómo llegar (Google Maps)', (await c.getByRole('link', { name: 'Cómo llegar' }).getAttribute('href')).includes('google.com/maps'))
  ok('WhatsApp de contacto', (await c.getByRole('link', { name: 'Escribir por WhatsApp' }).getAttribute('href')).startsWith('https://wa.me/'))
  ok('Horario visible', (await c.innerText()).includes('Lunes a viernes, 08:00 a 17:00'))
  ok('Mapa embebido', (await c.locator('iframe').getAttribute('src')).includes('output=embed'))

  // Teclado: enlace de salto
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  ok('Primer Tab: "Saltar al contenido"', (await page.evaluate(() => document.activeElement?.textContent?.trim())) === 'Saltar al contenido')

  ok('Sin errores de consola', errors.filter((e) => !/google|maps|gstatic/i.test(e)).length === 0, errors.join(' | ').slice(0, 200))
  await page.close()
}

/* ───────────────────────── Móvil ───────────────────────── */
for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 740 }]) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: true, hasTouch: true })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  const tag = `${vp.width}px`
  ok(`${tag}: sin desborde horizontal`, (await page.evaluate(() => document.documentElement.scrollWidth)) <= vp.width)
  ok(`${tag}: menú de escritorio oculto`, !(await page.locator('header nav[aria-label="Principal"]').isVisible()))
  await page.getByRole('button', { name: 'Abrir menú' }).tap()
  const menu = page.getByRole('dialog')
  await menu.waitFor()
  ok(`${tag}: menú móvil abre`, await menu.getByRole('link', { name: 'Esquemas' }).isVisible())
  await menu.getByRole('link', { name: 'Esquemas' }).tap()
  await page.waitForTimeout(1200)
  ok(`${tag}: menú cierra y navega`, !(await menu.isVisible()) && Math.abs(await page.locator('#esquemas').evaluate((el) => el.getBoundingClientRect().top)) < 140)
  await page.locator('#esquemas ul > li > button').first().tap()
  const sheet = page.getByRole('dialog')
  await sheet.waitFor()
  const w = await sheet.evaluate((el) => el.getBoundingClientRect().width)
  ok(`${tag}: ficha a ancho completo`, Math.abs(w - vp.width) < 2, `${Math.round(w)}px`)
  const fits = await sheet.locator('.ficha-acciones a, .ficha-acciones button').evaluateAll((els) => els.every((e) => e.scrollWidth <= e.clientWidth))
  ok(`${tag}: botones de la ficha sin cortes`, fits)
  const sizes = await page.locator('a:visible, button:visible').evaluateAll((els) =>
    els.filter((e) => !e.closest('svg') && !e.classList.contains('sr-only')).map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0 && r.height < 40).length)
  ok(`${tag}: objetivos táctiles ≥ 40px en la ficha`, sizes === 0, `${sizes} pequeños`)
  await ctx.close()
}

await browser.close()

const failed = results.filter((r) => !r.pass)
for (const r of results) console.log(`${r.pass ? '✔' : '✘'} ${r.name}${r.extra && !r.pass ? `  (${r.extra})` : ''}`)
console.log(`\n${results.length - failed.length}/${results.length} pruebas OK`)
process.exit(failed.length ? 1 : 0)
