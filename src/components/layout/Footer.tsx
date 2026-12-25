import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { InstagramIcon } from '@/components/shared/InstagramIcon'
import { EMPRESA, HORARIOS, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-preto dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo/logojc.jpg"
                alt="JC Montagem"
                width={48}
                height={48}
                className="w-15 h-15 object-contain drop-shadow-lg"
              />
              <div>
                <p className="font-bold text-white text-lg leading-tight">JC Montagem</p>
                <p className="text-xs text-gray-400 leading-tight">{EMPRESA.slogan}</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Montagem e desmontagem de móveis profissional em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.
            </p>
            <div className="flex items-center gap-1 text-amarelo">
              {'★★★★★'.split('').map((star, i) => (
                <span key={i} className="text-amarelo">{star}</span>
              ))}
              <span className="text-white text-sm ml-1">5,0 ({EMPRESA.avaliacoesGoogle} avaliações)</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Navegação</h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Início' },
                { href: '/servicos', label: 'Serviços' },
                { href: '/portfolio', label: 'Portfólio' },
                { href: '/sobre', label: 'Sobre nós' },
                { href: '/montadores', label: 'Nossos Montadores' },
                { href: '/avaliacoes', label: 'Avaliações' },
                { href: '/blog', label: 'Blog' },
                { href: '/contato', label: 'Contato' },
                { href: '/tutorial-agendamento', label: 'Tutorial de Agendamento' },
                { href: '/politica-privacidade', label: 'Política de Privacidade' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-amarelo transition-colors text-sm flex items-center gap-1"
                  >
                    <span className="text-amarelo">»</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${EMPRESA.telefone1.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-amarelo transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-amarelo flex-shrink-0" />
                  {EMPRESA.telefone1}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${EMPRESA.telefone2.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-amarelo transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-amarelo flex-shrink-0" />
                  {EMPRESA.telefone2}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMPRESA.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-amarelo transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 text-amarelo flex-shrink-0" />
                  {EMPRESA.email}
                </a>
              </li>
              <li>
                <a
                  href={EMPRESA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-amarelo transition-colors text-sm"
                >
                  <InstagramIcon className="w-4 h-4 text-amarelo flex-shrink-0" />
                  {EMPRESA.instagram}
                </a>
              </li>
              <li>
                <a
                  href={EMPRESA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-amarelo transition-colors text-sm"
                >
                  <MapPin className="w-4 h-4 text-amarelo flex-shrink-0" />
                  Ver no Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Horários</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 text-amarelo flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{HORARIOS.semana.label}</p>
                  <p className="text-gray-400">{HORARIOS.semana.abertura} – {HORARIOS.semana.fechamento}</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 text-amarelo flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{HORARIOS.sabado.label}</p>
                  <p className="text-gray-400">{HORARIOS.sabado.abertura} – {HORARIOS.sabado.fechamento}</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 text-amarelo flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{HORARIOS.domingo.label}</p>
                  <p className="text-gray-400">{HORARIOS.domingo.abertura} – {HORARIOS.domingo.fechamento}</p>
                  <p className="text-yellow-400 text-xs">+ R${HORARIOS.domingo.taxaAdicional} taxa adicional</p>
                </div>
              </li>
            </ul>

            <div className="mt-4">
              <p className="text-xs text-gray-400 mb-2">Cidades atendidas:</p>
              {EMPRESA.cidades.map((cidade) => (
                <span
                  key={cidade}
                  className="inline-block text-xs bg-gray-800 text-gray-300 rounded px-2 py-1 mr-1 mb-1"
                >
                  {cidade}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center sm:text-left">
            © {currentYear} JC Montagem. Todos os direitos reservados.
          </p>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-700  hover:bg-green-800 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
