export const galleryCategories = [
  'Todos',
  'Pintura',
  'Recuperação',
  'Acabamento',
] as const

export type GalleryCategory = (typeof galleryCategories)[number]

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'Todos'>
  image: string
}

export const galleryItems: GalleryItem[] = [
  { id: 'g2', title: 'Pintura automotiva', category: 'Pintura', image: '/images/gallery-2.jpg' },
  { id: 'g3', title: 'Recuperação de veículo', category: 'Recuperação', image: '/images/gallery-3.jpg' },
  { id: 'g4', title: 'Detalhe de acabamento', category: 'Acabamento', image: '/images/gallery-4.jpg' },
  { id: 'g5', title: 'Pintura em detalhes', category: 'Pintura', image: '/images/gallery-5.jpg' },
  { id: 'g6', title: 'Recuperação de peça', category: 'Recuperação', image: '/images/gallery-6.jpg' },
]
