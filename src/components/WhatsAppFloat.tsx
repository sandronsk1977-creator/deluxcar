import { MessageCircle } from 'lucide-react'
import { site, whatsappUrl } from '../config/site'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Falar com a ${site.brand} pelo WhatsApp`}
      className="wa-float fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-brand-red text-white shadow-[0_16px_40px_rgba(229,9,20,0.45)] transition hover:scale-105 hover:bg-brand-gold hover:text-brand-black sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={24} aria-hidden="true" />
    </a>
  )
}
