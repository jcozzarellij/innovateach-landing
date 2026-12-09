import {
  AwardIcon,
  BellRingIcon,
  ClipboardPenLineIcon,
  FilePenLineIcon,
  FileSearchIcon,
  GavelIcon,
  ListChecksIcon,
  MailCheckIcon,
} from 'lucide-react'
import { site } from '@/config/site'

const iconos = [
  FilePenLineIcon,
  FileSearchIcon,
  MailCheckIcon,
  ClipboardPenLineIcon,
  ListChecksIcon,
  GavelIcon,
  BellRingIcon,
  AwardIcon,
]
import { pasos } from '@/data/proceso'

export function Proceso() {
  return (
    <section id="proceso" tabIndex={-1} data-surface="dark" className="relative isolate overflow-hidden bg-brand-ink py-24 outline-none text-ivory lg:py-32">
      <div aria-hidden className="blob blob-b absolute -top-40 -left-56 -z-10 h-[26rem] w-[32rem] bg-lavender/25" />
      <div aria-hidden className="blob absolute -right-52 bottom-24 -z-10 h-80 w-[26rem] bg-gold/90" />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.025em] text-balance">
            ¿Cómo obtener la certificación?
          </h2>
          <p className="mt-7 max-w-[48ch] text-lg leading-relaxed text-ivory/80">
            {site.razonSocial} desarrolla procesos de evaluación de competencias laborales mediante la
            aplicación de evaluaciones teóricas y prácticas, conforme a los esquemas de certificación y a
            los procedimientos del Sistema de Gestión de Certificación de Personas.
          </p>
        </div>

        <ol className="route-list relative">
          {pasos.map((p, i) => {
            const Icon = iconos[i]
            return (
            <li
              key={p.titulo}
              id={`paso-${i + 1}`}
              className="route-step relative grid scroll-mt-28 grid-cols-[3.25rem_1fr] gap-x-5 pb-12 last:pb-0 sm:gap-x-7"
            >
              <span
                className={`route-dot relative z-10 flex size-[3.25rem] items-center justify-center rounded-full font-display text-xl font-extrabold ${
                  i === pasos.length - 1 ? 'bg-gold text-brand-ink' : 'bg-ivory text-brand-ink'
                }`}
                style={i === pasos.length - 1 ? { ['--dot-on' as string]: 'var(--color-gold)' } : undefined}
              >
                {i + 1}
              </span>
              <div className="pt-2.5">
                <h3 className="flex items-center gap-2.5 font-display text-2xl leading-tight font-bold tracking-[-0.01em]">
                  <Icon aria-hidden className="size-5 shrink-0 text-gold-soft" strokeWidth={2} />
                  {p.titulo}
                </h3>
                <p className="mt-2 max-w-[52ch] text-[1.02rem] leading-relaxed text-ivory/78">{p.texto}</p>
                {i === 3 && (
                  <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                    <li className="rounded-full bg-ivory/8 px-3 py-1.5 ring-1 ring-ivory/15">
                      Teórica: mínimo <strong className="text-gold-soft">70 %</strong>
                    </li>
                    <li className="rounded-full bg-ivory/8 px-3 py-1.5 ring-1 ring-ivory/15">
                      Práctica: <strong className="text-gold-soft">100 %</strong> de los criterios
                    </li>
                  </ul>
                )}
              </div>
            </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
