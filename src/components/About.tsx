import { Check } from 'lucide-react'
import { site } from '../config/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const highlights = ['Funilaria', 'Pintura', 'Acabamento profissional']

export function About() {
  return (
    <section id="sobre" className="relative border-y border-white/5 bg-[#0c0c0e] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Sobre a DELUXCAR"
          title="Paixão por automóveis. Compromisso com a excelência."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed text-brand-gray sm:text-xl">{site.description}</p>
            <p className="mt-6 leading-relaxed text-brand-gray/80">
              Cada veículo é tratado com atenção individual — da preparação da superfície ao último detalhe do brilho. O resultado é um acabamento que respeita a identidade original do carro.
            </p>

            <ul className="mt-9 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white"
                >
                  <Check size={15} className="text-brand-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="grid grid-cols-2 gap-4">
            <figure className="relative overflow-hidden rounded-lg border border-white/10">
              <img
                src="/images/about-1.svg"
                alt="Ilustração de veículo em processo de preparação para pintura"
                loading="lazy"
                className="h-full min-h-[260px] w-full object-cover"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest text-brand-gold">
                Preparo
              </figcaption>
            </figure>
            <figure className="relative mt-10 overflow-hidden rounded-lg border border-white/10">
              <img
                src="/images/about-2.svg"
                alt="Ilustração de acabamento e brilho da pintura automotiva"
                loading="lazy"
                className="h-full min-h-[260px] w-full object-cover"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-3 pt-10 text-xs font-bold uppercase tracking-widest text-brand-red-light">
                Acabamento
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
