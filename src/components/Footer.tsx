import { AtSign } from 'lucide-react'
import { site, whatsappUrl } from '../config/site'
import { services } from '../data/services'
import { BrandAwareText, BrandText } from './BrandText'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.9fr]">
          <div>
            <a href="#inicio" aria-label={`${site.brand}, início`} className="inline-block">
              <img src={site.logo} alt="" className="logo-neon h-16 w-auto max-w-[200px] object-contain" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-gray">
              <BrandAwareText text={site.description} />
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Navegação</h3>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-brand-gray transition hover:text-brand-gold">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Serviços</h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#servicos" className="text-sm text-brand-gray transition hover:text-brand-gold">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Contato</h3>
            <ul className="mt-5 space-y-3 text-sm text-brand-gray">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="transition hover:text-brand-gold">
                  {site.contact.phoneLabel}
                </a>
              </li>
              <li>{site.contact.address}</li>
              <li>Horário: {site.contact.hours}</li>
              <li>
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-brand-gold"
                >
                  <AtSign size={15} aria-hidden="true" />
                  {site.contact.instagramLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-brand-gray sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <BrandText />. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href={site.developer.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white transition hover:text-brand-gold"
            >
              {site.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
