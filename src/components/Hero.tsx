import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import { site, whatsappUrl } from '../config/site'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 120, damping: 18 })
  const springY = useSpring(pointerY, { stiffness: 120, damping: 18 })

  const rotateY = useTransform(springX, [-0.5, 0.5], [-11, 11])
  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9])
  const shiftX = useTransform(springX, [-0.5, 0.5], [-14, 14])
  const shiftY = useTransform(springY, [-0.5, 0.5], [-10, 10])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="inicio" className="relative overflow-hidden pt-[72px]">
      <div className="carbon-texture absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-brand-red/20 blur-[150px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-[10%] h-[460px] w-[460px] rounded-full bg-brand-gold/10 blur-[150px]" aria-hidden="true" />
      <div className="speed-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="relative z-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-brand-gold/30 bg-brand-gold/5 px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold shadow-[0_0_12px_#FFC400]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-gold">
              {site.slogan}
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="max-w-4xl text-[clamp(2rem,8vw,4.4rem)] font-black uppercase leading-[0.98] tracking-[-0.04em] text-white sm:text-[clamp(2.4rem,6.4vw,4.4rem)]"
          >
            <span className="block">Seu carro com</span>
            <span className="chrome-text block">aparência de novo.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg"
          >
            Excelência em funilaria e pintura, com qualidade, cuidado e acabamento profissional.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand-red px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(229,9,20,0.35)] transition hover:-translate-y-0.5 hover:bg-brand-gold hover:text-brand-black"
            >
              Solicitar orçamento
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:border-brand-gold hover:text-brand-gold"
            >
              Conheça nossos serviços
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          className="hero-stage relative mx-auto w-full max-w-[560px]"
        >
          <div className="absolute inset-[8%] rounded-full bg-brand-gold/10 blur-[90px]" aria-hidden="true" />
          <div className="absolute inset-[16%] rounded-full border border-brand-red/20" aria-hidden="true" />
          <div className="absolute inset-[26%] rounded-full border border-brand-gold/15" aria-hidden="true" />

          <motion.div
            style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 1200 }}
            className="logo-3d relative mx-auto flex aspect-[5/4] w-full max-w-[480px] items-center justify-center rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1a1a1d] via-[#0e0e10] to-[#080808] p-8 shadow-[0_45px_90px_rgba(0,0,0,0.75),0_0_70px_rgba(229,9,20,0.12)]"
          >
            <span className="pointer-events-none absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_45%)]" aria-hidden="true" />
            <span className="absolute -left-px top-10 h-20 w-[3px] bg-brand-red shadow-[0_0_18px_#E50914]" aria-hidden="true" />
            <span className="absolute -right-px bottom-10 h-20 w-[3px] bg-brand-gold shadow-[0_0_18px_#FFC400]" aria-hidden="true" />

            <motion.img
              src={site.logo}
              alt={`${site.brand}, ${site.slogan}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.86, rotateZ: -3 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1, rotateZ: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.21, 0.6, 0.35, 1] }}
              className="logo-neon relative z-10 w-full max-w-[390px] object-contain"
            />
          </motion.div>

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#080808]/80 px-4 py-2 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gray">
              Mova o cursor sobre a logo
            </span>
          </div>
        </motion.div>
      </div>

      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-brand-gray transition hover:text-brand-gold sm:block"
        aria-label="Rolar para a próxima seção"
      >
        <ArrowDown size={22} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
