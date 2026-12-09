import { useRef, useState, type ReactNode } from 'react'
import {
  ArrowRightIcon,
  CalendarClockIcon,
  CheckIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  FolderCheckIcon,
  ListChecksIcon,
  MapPinnedIcon,
  MessageCircleIcon,
  PrinterIcon,
  ScanSearchIcon,
  TargetIcon,
  type LucideIcon,
} from 'lucide-react'
import { Emblema } from '@/components/brand/Emblema'
import { WhatsappIcon } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { estado, whatsappUrl } from '@/config/site'
import { esquemas, evaluacion, type Esquema } from '@/data/esquemas'

function Bloque({ icon: Icon, titulo, nota, children }: { icon: LucideIcon; titulo: string; nota?: string; children: ReactNode }) {
  return (
    <section className="ficha-bloque py-6">
      <h3 className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.01em] text-brand-ink">
        <Icon aria-hidden className="size-[1.15rem] shrink-0 text-gold-deep" />
        {titulo}
      </h3>
      {nota && <p className="mt-1 pl-7 text-xs text-ink-soft italic">{nota}</p>}
      <div className="mt-3 pl-7 text-[0.97rem] leading-relaxed text-brand-ink">{children}</div>
    </section>
  )
}

function Lista({ items, marca = 'punto' }: { items: string[]; marca?: 'punto' | 'check' }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[1rem_1fr] gap-2.5">
          {marca === 'check' ? (
            <CheckIcon aria-hidden className="mt-1 size-4 text-gold-deep" strokeWidth={2.5} />
          ) : (
            <span aria-hidden className="mt-2.5 size-1.5 rounded-full bg-gold" />
          )}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function Ficha({ e, i }: { e: Esquema; i: number }) {
  const meta: [string, string][] = [
    ['Código', e.codigo],
    ['Versión', e.version],
    ['Vigencia', e.vigencia],
  ]
  return (
    <>
      <header className="ficha-cabecera relative shrink-0 overflow-hidden bg-brand-ink px-7 pt-14 pb-8 text-ivory">
        <div aria-hidden className="blob absolute -top-24 -right-24 h-56 w-64 bg-gold/80" />
        <Emblema id={e.id} index={i} className="relative size-16" />
        <SheetTitle tabIndex={-1} className="relative mt-5 outline-none font-display text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em] text-balance text-ivory">
          {e.nombre}
        </SheetTitle>
        <SheetDescription className="relative mt-3 text-base leading-relaxed text-ivory/80">
          {e.descripcionFicha}
        </SheetDescription>
        <dl className="relative mt-6 grid grid-cols-2 gap-3">
          {meta.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-ivory/8 px-3 py-2.5 ring-1 ring-ivory/12 first:col-span-2">
              <dt className="label-caps text-[0.6rem] text-gold-soft">{k}</dt>
              <dd className="mt-1 font-display text-[0.95rem] leading-tight font-bold break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="relative mt-4 text-sm text-ivory/70">
          Perfil: <span className="text-ivory">{e.perfil}</span>
        </p>
        <Badge
          data-wrap
          variant="outline"
          className="relative mt-4 h-auto border-gold/50 px-3 py-1 font-caps text-[0.62rem] font-semibold tracking-[0.18em] text-gold-soft uppercase"
        >
          {estado.esquemas}
        </Badge>
      </header>

      <div className="shrink-0 px-7 pb-4 [&>section+section]:border-t [&>section+section]:border-brand-ink/10">
        <Bloque icon={TargetIcon} titulo="Alcance">
          <p>{e.alcance}</p>
        </Bloque>
        <Bloque icon={ListChecksIcon} titulo="Competencias que se evaluarán">
          <Lista items={e.competencias} marca="check" />
        </Bloque>
        <Bloque icon={ClipboardCheckIcon} titulo="Prerrequisitos" nota="Transcripción textual del esquema">
          <dl className="space-y-3">
            {e.prerrequisitos.map((p) => (
              <div key={p.rubro}>
                <dt className="text-sm font-semibold text-ink-soft">{p.rubro}</dt>
                {p.texto && <dd className="mt-0.5">{p.texto}</dd>}
                {p.items && (
                  <dd className="mt-1.5">
                    <Lista items={p.items} />
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </Bloque>
        <Bloque icon={FolderCheckIcon} titulo="Documentos habilitantes">
          <Lista items={e.documentos} />
        </Bloque>
        <Bloque icon={ScanSearchIcon} titulo="Evaluación y resultado">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-lilac px-4 py-3">
              <p className="label-caps text-[0.6rem] text-ink-soft">Teórica</p>
              <p className="mt-1 font-display text-xl font-extrabold whitespace-nowrap sm:text-2xl">70 %</p>
              <p className="text-xs leading-snug text-ink-soft">calificación mínima</p>
            </div>
            <div className="rounded-xl bg-lilac px-4 py-3">
              <p className="label-caps text-[0.6rem] text-ink-soft">Práctica</p>
              <p className="mt-1 font-display text-xl font-extrabold whitespace-nowrap sm:text-2xl">100 %</p>
              <p className="text-xs leading-snug text-ink-soft">de los criterios</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            Teórica: {evaluacion.teorica} Práctica: {evaluacion.practica}
          </p>
          <p className="mt-2">{evaluacion.resultado}</p>
        </Bloque>
        <Bloque icon={MapPinnedIcon} titulo="Lugar de evaluación">
          <p>{e.lugar}</p>
        </Bloque>
      </div>

      <footer className="ficha-acciones sticky bottom-0 mt-auto shrink-0 border-t border-brand-ink/10 bg-ivory/95 px-7 py-4 backdrop-blur">
        <Button asChild variant="brand-ink" size="xl" className="w-full">
          <a
            href={whatsappUrl(`Hola, quiero solicitar la certificación en el esquema "${e.nombre}" (${e.codigo}).`)}
            target="_blank"
            rel="noopener"
          >
            <WhatsappIcon className="size-5" />
            Solicitar certificación
          </a>
        </Button>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          <Button variant="brand-outline" size="pill" onClick={() => imprimirFicha()}>
            <PrinterIcon aria-hidden />
            Descargar requisitos
          </Button>
          <SheetClose asChild>
            <Button asChild variant="brand-outline" size="pill">
              <a href="#contacto">
                <MessageCircleIcon aria-hidden />
                Contactar al OEC
              </a>
            </Button>
          </SheetClose>
        </div>
      </footer>
    </>
  )
}

/** Imprime solo la ficha abierta (el navegador permite "Guardar como PDF"). */
function imprimirFicha() {
  document.body.classList.add('print-ficha')
  const limpiar = () => {
    document.body.classList.remove('print-ficha')
    window.removeEventListener('afterprint', limpiar)
  }
  window.addEventListener('afterprint', limpiar)
  window.print()
}

export function Esquemas() {
  const [abierto, setAbierto] = useState<{ e: Esquema; i: number } | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  return (
    <section
      id="esquemas"
      tabIndex={-1}
      data-surface="light"
      className="relative isolate overflow-hidden bg-lilac py-24 outline-none lg:py-32"
    >
      <div aria-hidden className="blob absolute -right-40 -bottom-40 -z-10 h-96 w-[28rem] bg-gold/25" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.025em] text-brand-ink">
            Esquemas de certificación
          </h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
            Conoce los esquemas disponibles para evaluar y reconocer tus competencias laborales.
            Selecciona un esquema para revisar su alcance, prerrequisitos, documentos y tipo de
            evaluación.
          </p>
        </div>

        <p className="label-caps mt-12 mb-3 text-[0.72rem] text-gold-deep">
          {estado.esquemas} · {esquemas.length}
        </p>
        <ul className="border-b border-brand-ink/15">
          {esquemas.map((e, i) => (
            <li key={e.id} className="border-t border-brand-ink/15">
              <button
                type="button"
                onClick={(ev) => {
                  opener.current = ev.currentTarget
                  setAbierto({ e, i })
                }}
                className="group grid w-full grid-cols-[3.5rem_1fr] items-center gap-x-5 gap-y-3 rounded-xl py-6 text-left transition-colors hover:bg-white/60 sm:grid-cols-[4.5rem_1fr_auto] sm:px-4 lg:gap-x-8"
              >
                <Emblema
                  id={e.id}
                  index={i}
                  className="size-14 transition-transform duration-300 group-hover:-rotate-6 sm:size-[4.5rem]"
                />
                <span className="min-w-0">
                  <span className="block font-display text-xl leading-tight font-bold tracking-[-0.01em] text-balance text-brand-ink sm:text-2xl">
                    {e.nombre}
                  </span>
                  <span className="mt-1.5 block max-w-[68ch] text-[0.98rem] leading-relaxed text-ink-soft">
                    {e.descripcion}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className="h-auto gap-1.5 border-brand-ink/15 bg-white/70 px-2.5 py-1 font-medium text-ink-soft [&>svg]:size-3.5! [&>svg]:text-gold-deep"
                    >
                      <FileTextIcon aria-hidden />
                      {e.codigo}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="h-auto gap-1.5 border-brand-ink/15 bg-white/70 px-2.5 py-1 font-medium text-ink-soft [&>svg]:size-3.5! [&>svg]:text-gold-deep"
                    >
                      <CalendarClockIcon aria-hidden />
                      Vigencia {e.vigencia}
                    </Badge>
                  </span>
                </span>
                <span className="col-start-2 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-brand-ink sm:col-start-auto">
                  <span className="underline decoration-gold decoration-2 underline-offset-[6px]">
                    Ver requisitos y alcance
                  </span>
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Sheet open={abierto !== null} onOpenChange={(o) => !o && setAbierto(null)}>
        <SheetContent
          side="right"
          onCloseAutoFocus={(ev) => {
            ev.preventDefault()
            if (!document.activeElement || document.activeElement === document.body) opener.current?.focus({ preventScroll: true })
          }}
          onOpenAutoFocus={(ev) => {
            ev.preventDefault()
            document.querySelector<HTMLElement>('.ficha [data-slot=sheet-title]')?.focus({ preventScroll: true })
          }}
          className="ficha w-full data-[side=right]:w-full gap-0 overflow-y-auto border-none bg-ivory p-0 text-brand-ink data-[side=right]:sm:max-w-xl [&>[data-slot=sheet-close]]:z-10 [&>[data-slot=sheet-close]]:size-10 [&>[data-slot=sheet-close]]:text-ivory [&>[data-slot=sheet-close]]:hover:bg-ivory/15 [&>[data-slot=sheet-close]]:hover:text-ivory"
        >
          {abierto && <Ficha e={abierto.e} i={abierto.i} />}
        </SheetContent>
      </Sheet>
    </section>
  )
}
