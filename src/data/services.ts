import { CarFront, Paintbrush, Sparkles, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  image: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'oficina-automotiva',
    title: 'Oficina automotiva',
    description: 'Atendimento automotivo para manter seu carro em dia.',
    image: '/images/service-1.jpg',
    icon: Wrench,
  },
  {
    id: 'oficina-alternativa',
    title: 'Oficina alternativa',
    description: 'Uma alternativa de oficina para o cuidado do dia a dia do seu veículo.',
    image: '/images/service-2.jpg',
    icon: CarFront,
  },
  {
    id: 'lanternagem-pintura',
    title: 'Lanternagem e pintura',
    description: 'Recuperação da lataria e pintura com acabamento profissional.',
    image: '/images/service-3.jpg',
    icon: Paintbrush,
  },
  {
    id: 'polimento',
    title: 'Polimento do simples ao cristalizado',
    description: 'Do polimento simples ao cristalizado, para realçar o brilho do seu carro.',
    image: '/images/service-4.jpg',
    icon: Sparkles,
  },
]
