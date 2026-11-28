import { CheckCircle2, Search, ShieldCheck, Sparkles, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BrandText } from './BrandText'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const differentials: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Qualidade nos serviços', description: 'Processo cuidadoso em cada etapa, do preparo à aplicação final.', icon: ShieldCheck },
  { title: 'Atenção aos detalhes', description: 'Nada é deixado de lado quando o assunto é acabamento.', icon: Search },
  { title: 'Compromisso com o cliente', description: 'Comunicação clara e respeito ao que foi combinado.', icon: Users },
  { title: 'Acabamento profissional', description: 'Superfície uniforme, brilho consistente e pintura bem aplicada.', icon: Sparkles },
  { title: 'Cuidado com cada veículo', description: 'Cada carro é tratado como único, do início ao fim do serviço.', icon: CheckCircle2 },
]

export function Differentials() {
  return (
    <section id="diferenciais" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker={<>Por que a <BrandText /></>}
          title="Detalhes que fazem a diferença."
          description="Mais do que reparo, um compromisso com o jeito certo de cuidar do seu carro."
          align="center"
          titleClassName="whitespace-nowrap text-[clamp(1.1rem,5.6vw,2.25rem)]"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="group relative h-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#141416] to-[#0b0b0d] p-7 transition hover:border-brand-gold/40">
                  <span className="absolute -right-3 -top-5 text-6xl font-black text-white/[0.025]" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="relative grid h-12 w-12 place-items-center rounded-sm border border-brand-red/40 bg-brand-red/10 text-brand-red transition group-hover:border-brand-gold group-hover:text-brand-gold">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-6 text-lg font-bold uppercase tracking-tight text-white">{item.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-brand-gray">{item.description}</p>
                </article>
              </Reveal>
            )
          })}

          <Reveal delay={0.3}>
            <div className="flex h-full items-center rounded-lg border border-brand-gold/20 bg-brand-gold/[0.04] p-7">
              <p className="text-sm font-semibold uppercase leading-relaxed tracking-wide text-brand-gold">
                Seu carro em boas mãos. Do primeiro contato ao último brilho.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
