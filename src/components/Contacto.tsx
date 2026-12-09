import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WhatsappIcon } from '@/components/icons'
import { mailUrl, mapaEmbedUrl, mapaUrl, site, telUrl, whatsappUrl } from '@/config/site'

export function Contacto() {
  const filas = [
    { icon: MapPinIcon, k: 'Dirección', v: site.direccion, href: mapaUrl, cta: 'Cómo llegar' },
    { icon: ClockIcon, k: 'Horario de atención', v: site.horario },
    { icon: PhoneIcon, k: 'Teléfono', v: site.telefono, href: telUrl, cta: 'Llamar' },
    { icon: MailIcon, k: 'Correo electrónico', v: site.correo, href: mailUrl('Consulta sobre certificación'), cta: 'Escribir' },
  ]

  return (
    <section id="contacto" tabIndex={-1} data-surface="light" className="outline-none bg-ivory py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.025em] text-brand-ink">
            Contacto
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
            Escríbenos para iniciar tu solicitud o resolver dudas sobre los esquemas y el proceso.
          </p>

          <Button asChild variant="brand-ink" size="xl" className="mt-9">
            <a
            href={whatsappUrl('Hola, quiero información sobre la certificación de competencias.')}
            target="_blank"
            rel="noopener"
            >
            <WhatsappIcon className="size-5 text-gold-soft" />
            Escribir por WhatsApp
          </a>
          </Button>

          <dl className="mt-12 divide-y divide-brand-ink/10 border-y border-brand-ink/10">
            {filas.map(({ icon: Icon, k, v, href, cta }) => (
              <div key={k} className="flex items-start gap-4 py-5">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={2} />
                <div className="min-w-0 flex-1">
                  <dt className="text-sm font-semibold text-ink-soft">{k}</dt>
                  <dd className="mt-1 text-base break-words text-brand-ink">{v}</dd>
                </div>
                {href && (
                  <Button asChild variant="brand-outline" size="pill" className="shrink-0 self-center">
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                      {cta}
                    </a>
                  </Button>
                )}
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-2xl bg-lilac shadow-[0_18px_40px_-24px_rgb(58_42_77/0.45)] lg:min-h-full">
          <iframe
            title={`Mapa: ${site.direccion}`}
            src={mapaEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  )
}
