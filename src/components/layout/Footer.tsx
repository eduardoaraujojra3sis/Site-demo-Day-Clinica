import React from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'
import { SITE, NAV_ITEMS } from '../../data/content'

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const Footer = React.forwardRef<HTMLElement>((_, ref) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer ref={ref} className="bg-petroleum-deep">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          <div>
            <img
              src="/images/day-clinica/logo-day-clinica.png"
              alt={SITE.name}
              className="h-20 w-auto mb-4"
            />
            <p className="font-display italic text-sm text-sand/60 mb-5">{SITE.description}</p>
            <div className="w-8 h-px bg-champagne/30" />
          </div>

          <nav aria-label="Links do rodapé">
            <h3 className="font-sans text-xs uppercase tracking-[0.25em] text-champagne mb-6">
              Navegação
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-sm text-sand/60 hover:text-warm-white transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-sans text-xs uppercase tracking-[0.25em] text-champagne mb-6">
              Contato
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href={SITE.phoneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 font-sans text-sm text-sand/60 hover:text-warm-white transition-colors duration-300"
                >
                  <Phone size={14} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-champagne/50" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3 font-sans text-sm text-sand/60 hover:text-warm-white transition-colors duration-300"
                >
                  <Mail size={14} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-champagne/50" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 font-sans text-sm text-sand/60">
                  <MapPin size={14} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-champagne/50" />
                  <span className="leading-relaxed">{SITE.address}</span>
                </span>
              </li>
            </ul>
            <p className="font-sans text-xs text-champagne/50 italic mt-5">
              Atendimento mediante agendamento
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs uppercase tracking-[0.25em] text-champagne mb-6">
              Redes
            </h3>
            <div className="flex items-center gap-4 mb-4">
              <span title="Em breve">
                <InstagramIcon className="w-5 h-5 text-sand/40" />
              </span>
              <span title="Em breve">
                <WhatsAppIcon className="w-5 h-5 text-sand/40" />
              </span>
            </div>
            <p className="font-sans text-xs text-champagne/60">Siga-nos</p>
          </div>
        </div>

        <div className="border-t border-champagne/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-sans text-xs text-champagne/60">
            &copy; {currentYear} {SITE.name}. Todos os direitos reservados.
          </p>
          <p className="font-sans text-[11px] text-champagne/60">
            Desenvolvido por <span className="font-medium">KRONUS</span>
          </p>
        </div>
      </div>
    </footer>
  )
})

Footer.displayName = 'Footer'

export default Footer
