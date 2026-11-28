import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '../config/site'
import { services } from '../data/services'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="O que fazemos"
          title="Serviços pensados para devolver o melhor de cada carro."
          description="Da lataria ao brilho final, cada etapa é executada com cuidado e acabamento profissional."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.id} delay={index * 0.06}>
                <article className="service-card group relative h-full overflow-hidden rounded-lg border border-white/10 bg-[#101012] transition duration-300 hover:-translate-y-1.5 hover:border-brand-red/60">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={service.image}
                      alt={`Ilustração do serviço de ${service.title.toLowerCase()}`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#101012] via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-sm border border-brand-gold/40 bg-black/70 text-brand-gold backdrop-blur-sm">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-brand-red-light">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-gray">{service.description}</p>
                  </div>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-brand-red to-brand-gold transition-transform duration-300 group-hover:scale-x-100" />
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border-b border-brand-gold pb-1 text-sm font-bold uppercase tracking-[0.14em] text-brand-gold transition hover:text-white"
          >
            Quer saber mais sobre algum serviço?
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
