import { ArrowDownIcon, HourglassIcon, RouteIcon } from 'lucide-react'
import { RouteMap } from '@/components/RouteMap'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { estado } from '@/config/site'

export function Hero() {
  return (
    <section id="inicio" data-surface="dark" className="relative isolate flex min-h-svh items-center overflow-hidden bg-brand-ink text-ivory">
      {/* Formas orgánicas del certificado */}
      <div aria-hidden className="blob absolute -bottom-48 -left-40 -z-10 h-72 w-96 bg-gold" />
      <div aria-hidden className="blob blob-b absolute -top-48 -right-52 -z-10 h-[28rem] w-[34rem] bg-lavender/35" />
      <div aria-hidden className="dots absolute right-[18%] bottom-0 -z-10 h-10 w-72 opacity-40" />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8 lg:pt-32 lg:pb-20">
        <div className="max-w-xl min-w-0">
          <h1 className="font-display text-[clamp(2.75rem,6.4vw,5rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance">
            Certificación de competencias laborales
          </h1>
          <p className="mt-7 max-w-[44ch] text-lg leading-relaxed text-ivory/80">
            La certificación de competencias permite reconocer formalmente los conocimientos,
            habilidades y destrezas que una persona ha adquirido mediante su experiencia, formación o
            actividad laboral.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="brand" size="xl">
              <a id="cta-esquemas" href="#esquemas">
                Conocer los esquemas
                <ArrowDownIcon aria-hidden />
              </a>
            </Button>
            <Button asChild variant="brand-ghost" size="xl">
              <a href="#proceso">
                <RouteIcon aria-hidden />
                Ver el proceso
              </a>
            </Button>
          </div>
          <Badge
            data-wrap
            variant="outline"
            className="mt-10 h-auto max-w-full text-left gap-2 border-gold/50 px-3.5 py-1.5 font-caps text-[0.68rem] font-semibold tracking-[0.18em] text-gold-soft uppercase"
          >
            <HourglassIcon aria-hidden />
            {estado.linea}
          </Badge>
        </div>

        <div>
          <p className="label-caps mb-4 text-[0.7rem] text-ivory/70 lg:hidden">Tu ruta en 8 pasos</p>
          <RouteMap variant="wide" className="hidden lg:block" />
          <RouteMap variant="narrow" className="mx-auto max-w-sm lg:hidden" />
        </div>
      </div>
    </section>
  )
}
