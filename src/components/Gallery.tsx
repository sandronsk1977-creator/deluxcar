import { AnimatePresence, motion } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { galleryCategories, galleryItems, type GalleryCategory, type GalleryItem } from '../data/gallery'
import { BeforeAfter } from './BeforeAfter'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const [active, setActive] = useState<GalleryCategory>('Todos')
  const [selected, setSelected] = useState<GalleryItem | null>(null)

  const visible = useMemo(
    () => (active === 'Todos' ? galleryItems : galleryItems.filter((item) => item.category === active)),
    [active],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section id="galeria" className="border-y border-white/5 bg-[#0c0c0e] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Galeria de trabalhos"
          title="Resultados que falam por si."
          description="Arraste a linha e veja a transformação. Clique nas fotos para ampliar os trabalhos."
        />

        <div className="mt-12">
          <BeforeAfter />
        </div>

        <Reveal className="mt-10 flex flex-wrap gap-2">
          {galleryCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`rounded-sm border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                active === category
                  ? 'border-brand-red bg-brand-red text-white'
                  : 'border-white/10 text-brand-gray hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="gallery-tile group relative overflow-hidden rounded-lg border border-white/10 text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-4 rounded-sm border border-brand-gold/40 bg-black/60 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-gold backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-bold uppercase tracking-wide text-white">{item.title}</span>
                  <ZoomIn size={18} className="text-brand-gold transition group-hover:scale-110" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ampliada: ${selected.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-white/15 bg-[#0c0c0e] shadow-2xl"
            >
              <img src={selected.image} alt={selected.title} className="max-h-[78vh] w-full object-contain" />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-white">{selected.title}</p>
                  <p className="text-xs text-brand-gray">{selected.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="grid h-10 w-10 place-items-center rounded-sm border border-white/15 text-white transition hover:border-brand-red hover:text-brand-red"
                  aria-label="Fechar imagem"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
