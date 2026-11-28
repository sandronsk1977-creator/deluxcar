import { useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { site } from '../config/site'
import { Reveal } from './Reveal'

export function BeforeAfter() {
  const [position, setPosition] = useState(50)

  const updateFromPointer = (clientX: number, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromPointer(event.clientX, event.currentTarget)
    event.preventDefault()
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      updateFromPointer(event.clientX, event.currentTarget)
    }
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const steps: Record<string, number> = {
      ArrowLeft: -2,
      ArrowDown: -2,
      ArrowRight: 2,
      ArrowUp: 2,
      PageDown: -10,
      PageUp: 10,
    }

    if (event.key === 'Home') setPosition(0)
    else if (event.key === 'End') setPosition(100)
    else if (event.key in steps) {
      setPosition((current) => Math.min(100, Math.max(0, current + steps[event.key])))
    } else return

    event.preventDefault()
  }

  const rounded = Math.round(position)

  return (
    <Reveal>
      <div
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-lg border border-brand-gold/25 bg-black shadow-[0_30px_70px_rgba(0,0,0,0.55)] sm:aspect-[16/9]"
        style={{ touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <img
          src={site.beforeAfter.after}
          alt="Carro com pintura restaurada e acabamento profissional"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src={site.beforeAfter.before}
            alt="Mesmo carro com pintura opaca, amassados e arranhões antes da restauração"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 rounded-sm border border-brand-red/60 bg-black/75 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          Antes
        </span>
        <span className="absolute right-4 top-4 rounded-sm border border-brand-gold/60 bg-black/75 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-gold backdrop-blur-sm">
          Depois
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-brand-gold shadow-[0_0_18px_rgba(255,196,0,0.8)]"
          style={{ left: `${position}%` }}
        />

        <button
          type="button"
          role="slider"
          aria-label="Comparar antes e depois"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${rounded}% da imagem original visível`}
          onKeyDown={handleKeyDown}
          className="absolute top-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-black bg-brand-gold text-lg font-black text-black shadow-[0_8px_24px_rgba(0,0,0,0.7)] sm:h-14 sm:w-14"
          style={{ left: `${position}%` }}
        >
          ⟷
        </button>

        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-brand-gray backdrop-blur-sm">
          Arraste a linha para comparar
        </span>
      </div>
    </Reveal>
  )
}
