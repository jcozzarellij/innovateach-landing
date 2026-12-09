import { Logo } from '@/components/brand/Logo'
import { Separator } from '@/components/ui/separator'
import { estado, nav, site } from '@/config/site'

export function Footer() {
  return (
    <footer data-surface="dark" className="relative isolate overflow-hidden bg-brand-ink text-ivory">
      <div aria-hidden className="dots absolute top-0 left-1/2 -z-10 h-8 w-80 -translate-x-1/2 opacity-30" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div>
          <Logo tone="blanco" className="w-60" />
          <p className="mt-6 text-sm leading-relaxed text-ivory/70">
            {site.razonSocial}
            <br />
            RUC {site.ruc} · {site.direccion}
          </p>
          <p className="label-caps mt-5 text-[0.68rem] text-gold-soft">{estado.linea}</p>
        </div>
        <nav aria-label="Pie de página" className="lg:justify-self-end">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-1 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-block py-2.5 text-ivory/80 transition-colors hover:text-gold-soft">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Separator className="bg-ivory/10" />
      <div>
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ivory/55 sm:px-8">
          © {new Date().getFullYear()} {site.razonSocial}
        </p>
      </div>
    </footer>
  )
}
