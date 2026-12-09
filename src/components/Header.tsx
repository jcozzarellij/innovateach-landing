import { useEffect, useRef, useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { WhatsappIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { nav, site, whatsappUrl } from '@/config/site'

/** Detecta si la barra flota sobre una sección clara u oscura (data-surface). */
function useSurfaceUnderBar() {
  const [light, setLight] = useState(false)
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const el = document
        .elementsFromPoint(window.innerWidth / 2, 48)
        .find((n) => !n.closest('header'))
        ?.closest<HTMLElement>('[data-surface]')
      setLight(el?.dataset.surface === 'light')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return light
}

/**
 * Scrollspy: nativo con scroll-target-group + :target-current;
 * IntersectionObserver como respaldo. aria-current refleja el estado.
 */
function useScrollSpy() {
  const ref = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const list = ref.current
    if (!list) return
    const links = [...list.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    const mark = (active: Element | null, withClass = false) =>
      links.forEach((a) => {
        const on = a === active
        if (withClass) a.classList.toggle('target-current', on)
        if (on) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      })

    if (CSS.supports('scroll-target-group: auto')) {
      const sync = () => mark(list.querySelector('a:target-current'))
      sync()
      document.addEventListener('scrollend', sync)
      return () => document.removeEventListener('scrollend', sync)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) mark(links.find((a) => a.hash === `#${e.target.id}`) ?? null, true)
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])
  return ref
}

export function Header() {
  const light = useSurfaceUnderBar()
  const spyRef = useScrollSpy()
  return (
    <header
      data-glass={light ? 'light' : 'dark'}
      className="group/bar fixed inset-x-0 top-0 z-40 px-3 pt-3 text-ivory transition-colors duration-300 data-[glass=light]:text-brand-ink sm:px-5 sm:pt-4"
    >
      <div className="glass-bar mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 rounded-full pr-2 pl-5 sm:pl-7">
        <a href="#inicio" className="shrink-0 rounded-md py-1.5" aria-label="Innovateach, ir al inicio">
          <Logo tone={light ? 'color' : 'blanco'} className="w-36 sm:w-44" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul ref={spyRef} className="spy flex items-center gap-7">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="spy-link label-caps text-[0.72rem] opacity-90 transition-colors hover:text-gold-soft group-data-[glass=light]/bar:hover:text-gold-deep"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="brand" size="pill" className="hidden sm:inline-flex">
            <a href={whatsappUrl()} target="_blank" rel="noopener">
              <WhatsappIcon className="size-4" />
              {site.telefono}
            </a>
          </Button>

          <Sheet>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-current/10 lg:hidden"
              aria-label="Abrir menú"
            >
              <MenuIcon className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] border-none bg-brand-ink text-ivory sm:max-w-sm [&>[data-slot=sheet-close]]:size-10 [&>[data-slot=sheet-close]]:text-ivory [&>[data-slot=sheet-close]]:hover:bg-ivory/15 [&>[data-slot=sheet-close]]:hover:text-ivory">
              <SheetTitle className="sr-only">Menú</SheetTitle>
              <nav aria-label="Menú móvil" className="mt-16 px-6">
                <ul className="flex flex-col">
                  {nav.map((n) => (
                    <li key={n.href} className="border-b border-ivory/10">
                      <SheetClose asChild>
                        <a
                          href={n.href}
                          className="block py-4 font-display text-2xl font-bold tracking-tight hover:text-gold-soft"
                        >
                          {n.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="brand" size="xl" className="mt-8 w-full">
                  <a href={whatsappUrl()} target="_blank" rel="noopener">
                    <WhatsappIcon className="size-5" />
                    WhatsApp {site.telefono}
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
