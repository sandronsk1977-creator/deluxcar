import { Reveal } from './Reveal'

interface SectionHeadingProps {
  kicker: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ kicker, title, description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-brand-red-light">{kicker}</p>
      <h2 className="text-3xl font-black uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-brand-gray ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {description}
        </p>
      )}
      <div className={`mt-6 h-px w-24 bg-gradient-to-r ${centered ? 'mx-auto from-brand-red to-brand-gold' : 'from-brand-red to-brand-gold'}`} />
    </Reveal>
  )
}
