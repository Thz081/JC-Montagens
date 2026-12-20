import Link from 'next/link'
import Image from 'next/image'
import { EMPRESA, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-preto">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        poster="/images/hero-bg.jpg"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo/logojc.png"
            alt="JC Montagem"
            width={80}
            height={80}
            className="w-20 h-20 object-contain drop-shadow-lg"
            priority
          />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-amarelo/20 border border-amarelo/40 text-amarelo px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
          <span>⭐ 5,0</span>
          <span className="text-white/60">—</span>
          <span>{EMPRESA.avaliacoesGoogle} avaliações no Google</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
          Seu móvel pronto,{' '}
          <span className="text-amarelo">do jeito certo.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Montagem e desmontagem de móveis em{' '}
          <span className="text-white font-medium">Jaboatão dos Guararapes</span>,{' '}
          <span className="text-white font-medium">Recife</span> e{' '}
          <span className="text-white font-medium">Cabo de Santo Agostinho</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amarelo text-preto font-bold px-8 py-4 rounded-lg hover:bg-yellow-400 transition-all duration-200 text-lg flex items-center gap-2 shadow-lg hover:shadow-amarelo/30 hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Agendar via WhatsApp
          </a>
          <Link
            href="#servicos"
            className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white hover:text-preto transition-all duration-200 text-lg"
          >
            Ver nossos serviços
          </Link>
        </div>

    
      </div>
    </section>
  )
}
