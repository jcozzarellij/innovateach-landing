import type { ReactNode } from 'react'
import {
  BadgeCheckIcon,
  BuildingIcon,
  EyeIcon,
  FileDigitIcon,
  LockKeyholeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ScaleIcon,
  SearchCheckIcon,
  ShieldCheckIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react'
import { Monograma } from '@/components/brand/Logo'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { site } from '@/config/site'

const principios: [string, LucideIcon][] = [
  ['Imparcialidad', ScaleIcon],
  ['Confidencialidad', LockKeyholeIcon],
  ['Objetividad', SearchCheckIcon],
  ['Transparencia', EyeIcon],
  ['Igualdad de oportunidades', UsersIcon],
  ['Protección de la información', ShieldCheckIcon],
]

export function Nosotros() {
  const r = site.reconocimiento
  const datos: [string, LucideIcon, ReactNode][] = [
    ['Razón social', BuildingIcon, site.razonSocial],
    ['RUC', FileDigitIcon, site.ruc],
    ['Dirección', MapPinIcon, site.direccion],
    ['Teléfono', PhoneIcon, site.telefono],
    ['Correo electrónico', MailIcon, site.correo],
    [
      'Reconocimiento',
      BadgeCheckIcon,
      site.reconocido ? (
        <>
          N.° {r.numero} · {r.fecha} · vigente hasta {r.vigencia}
          {r.enlaceVerificacion && (
            <>
              {' · '}
              <a href={r.enlaceVerificacion} target="_blank" rel="noopener" className="link">
                Verificar
              </a>
            </>
          )}
        </>
      ) : (
        <span className="text-ink-soft">
          Número, fecha y vigencia se publicarán al obtener el reconocimiento.
        </span>
      ),
    ],
  ]

  return (
    <section
      id="nosotros"
      tabIndex={-1}
      data-surface="light"
      className="bg-ivory py-24 outline-none lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.025em] text-brand-ink">
            Sobre INNOVATEACH
          </h2>
          <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
            {site.razonSocial} es una organización orientada a la evaluación de competencias
            laborales y al reconocimiento de los conocimientos, habilidades y destrezas demostrados por
            las personas.
          </p>
          <p className="mt-10 mb-4 text-base font-semibold text-brand-ink">
            Sus procesos se desarrollan bajo principios de:
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {principios.map(([p, Icon]) => (
              <li key={p}>
                <Badge
                  variant="outline"
                  className="h-auto gap-2 border-brand-ink/20 bg-white px-4 py-2 text-[0.95rem] font-medium text-brand-ink [&>svg]:size-4! [&>svg]:text-gold-deep"
                >
                  <Icon aria-hidden />
                  {p}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <Card className="relative gap-0 overflow-visible rounded-2xl border-0 bg-white py-0 shadow-[0_18px_40px_-24px_rgb(58_42_77/0.45)] ring-0">
          <Monograma className="absolute -top-8 right-8 w-16 rounded-xl bg-ivory p-2 shadow-sm" />
          <CardHeader className="px-7 pt-8 sm:px-10 sm:pt-10">
            <CardTitle className="label-caps text-[0.75rem] text-gold-deep">
              Datos institucionales
            </CardTitle>
          </CardHeader>
          <CardContent className="px-7 pb-6 sm:px-10 sm:pb-8">
            <dl className="divide-y divide-brand-ink/10">
              {datos.map(([k, Icon, v]) => (
                <div key={k} className="grid grid-cols-[1.25rem_1fr] gap-x-3 gap-y-1 py-4 sm:grid-cols-[1.25rem_9rem_1fr] sm:gap-x-4">
                  <Icon aria-hidden className="mt-0.5 size-[1.1rem] text-gold-deep" />
                  <dt className="text-sm font-semibold text-ink-soft">{k}</dt>
                  <dd className="col-start-2 text-base break-words text-brand-ink sm:col-start-auto">{v}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
