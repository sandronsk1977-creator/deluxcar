import { AtSign, Clock, MapPin, Phone } from 'lucide-react'
import { mapsEmbedUrl, mapsUrl, site, whatsappUrl } from '../config/site'
import { BrandText } from './BrandText'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const contactRows = [
    { icon: Phone, label: 'Telefone / WhatsApp', value: site.contact.phoneLabel, href: whatsappUrl(), external: true },
    { icon: MapPin, label: 'Endereço', value: site.contact.address, href: mapsUrl(), external: true },
    { icon: Clock, label: 'Horário de funcionamento', value: site.contact.hours },
    { icon: AtSign, label: 'Instagram', value: site.contact.instagramLabel, href: site.contact.instagramUrl, external: true },
  ]

  return (
    <section id="contato" className="bg-[#0c0c0e] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Contato"
          title="Vamos conversar sobre o seu carro."
          description={<>Os dados abaixo ficam centralizados em src/config/site.ts. Atualize quando quiser.</>}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="h-full rounded-lg border border-white/10 bg-gradient-to-br from-[#141416] to-[#0a0a0c] p-7 sm:p-9">
              <h3 className="text-xl font-black uppercase tracking-tight text-white">
                Fale com a <BrandText />
              </h3>
              <div className="mt-7 space-y-1">
                {contactRows.map((row) => {
                  const Icon = row.icon
                  const content = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-brand-gold/30 bg-brand-gold/5 text-brand-gold">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-red-light">
                          {row.label}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-white">{row.value}</span>
                      </span>
                    </>
                  )
                  const classes = 'flex items-start gap-4 rounded-sm border-b border-white/5 py-5 transition hover:bg-white/[0.02]'

                  return row.href ? (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noreferrer' : undefined}
                      className={classes}
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={row.label} className={classes}>
                      {content}
                    </div>
                  )
                })}
              </div>

              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-brand-red px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-brand-gold hover:text-brand-black sm:w-auto"
              >
                Solicitar orçamento
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-black lg:min-h-[520px]">
              <iframe
                title="Mapa de localização da DELUXCAR"
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale"
                allowFullScreen
              />
              <span className="pointer-events-none absolute left-4 top-4 rounded-sm border border-brand-gold/40 bg-black/80 px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-brand-gold backdrop-blur-sm">
                Onde estamos
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
