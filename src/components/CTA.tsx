import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '../config/site'
import { BrandAwareText } from './BrandText'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './WhatsAppIcon'

export function CTA() {
  return (
    <section className="relative overflow-hidden border-y border-brand-red/20 bg-black py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/20 blur-[130px]" aria-hidden="true" />
      <div className="speed-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <Reveal className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full border border-brand-red/50 bg-brand-red/10 text-brand-red">
          <WhatsAppIcon size={24} />
        </span>
        <h2 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl">
          Seu carro merece o melhor!
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg">
          <BrandAwareText text="Entre em contato com a DELUXCAR e solicite seu orçamento." />
        </p>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center justify-center gap-2 rounded-sm bg-brand-red px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-[0_18px_50px_rgba(229,9,20,0.4)] transition hover:-translate-y-0.5 hover:bg-brand-gold hover:text-brand-black"
        >
          Falar pelo WhatsApp
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  )
}
