import { Fragment } from 'react'
import { site } from '../config/site'

interface BrandTextProps {
  className?: string
}

/** Texto DELUXCAR em 3D branco, com neon pulsante discreto. */
export function BrandText({ className = '' }: BrandTextProps) {
  return <span className={`brand-3d ${className}`.trim()}>{site.brand}</span>
}

interface BrandAwareTextProps {
  text: string
  className?: string
}

/** Mantém o texto original e estiliza apenas as ocorrências de DELUXCAR. */
export function BrandAwareText({ text, className }: BrandAwareTextProps) {
  const parts = text.split(site.brand)

  return (
    <span className={className}>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <BrandText />}
          {part}
        </Fragment>
      ))}
    </span>
  )
}
