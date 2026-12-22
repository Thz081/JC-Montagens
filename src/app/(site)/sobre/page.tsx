import type { Metadata } from 'next'
import { MapPin, Phone, Star } from 'lucide-react'
import { EMPRESA, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Sobre a JC Montagem',
  description: 'Conheça a história da JC Montagem, empresa de montagem de móveis em Pernambuco com mais de 5 anos de experiência e 107 avaliações 5 estrelas.',
}

export default function SobrePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Nossa história</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Sobre a JC Montagem</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Mais de 5 anos servindo Pernambuco com qualidade, pontualidade e compromisso.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-preto dark:text-white mb-6">Nossa história</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  A JC Montagem nasceu da paixão pela marcenaria e do desejo de oferecer um serviço de montagem de móveis verdadeiramente profissional em Pernambuco.
                </p>
                <p>
                  Fundada por Henrique e seu pai, a empresa começou atendendo vizinhos e amigos em Jaboatão dos Guararapes. Com o boca a boca e a qualidade do trabalho, rapidamente expandimos para Recife e Cabo de Santo Agostinho.
                </p>
                <p>
                  Hoje, com mais de <strong>107 avaliações 5 estrelas no Google</strong> e centenas de clientes satisfeitos, somos referência em montagem de móveis na região metropolitana do Recife.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { valor: '5+', label: 'Anos de experiência' },
                { valor: '107', label: 'Avaliações 5★' },
                { valor: '500+', label: 'Clientes atendidos' },
                { valor: '3', label: 'Cidades atendidas' },
              ].map((stat, i) => (
                <div key={i} className="bg-amarelo-claro dark:bg-amarelo/10 border border-amarelo/30 rounded-xl p-6 text-center">
                  <p className="text-4xl font-extrabold text-preto dark:text-white">{stat.valor}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                titulo: 'Missão',
                texto: 'Oferecer serviços de montagem de móveis com qualidade, pontualidade e preço justo, contribuindo para o conforto e bem-estar dos nossos clientes.',
              },
              {
                titulo: 'Visão',
                texto: 'Ser a empresa de montagem de móveis mais reconhecida e confiável de Pernambuco, expandindo nossa atuação para toda a região.',
              },
              {
                titulo: 'Valores',
                texto: 'Honestidade, pontualidade, qualidade no trabalho, respeito ao cliente e compromisso com a excelência em cada serviço realizado.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-xl p-8 border-l-4 border-l-amarelo shadow-sm">
                <h3 className="text-xl font-bold text-preto dark:text-white mb-4">{item.titulo}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-preto dark:text-white mb-4">Cidades atendidas</h2>
            <p className="text-gray-600 dark:text-gray-400">Atendemos toda a região metropolitana do Recife.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {EMPRESA.cidades.map((cidade) => (
              <div key={cidade} className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-xl p-5">
                <MapPin className="w-6 h-6 text-amarelo flex-shrink-0" />
                <span className="font-semibold text-preto dark:text-white">{cidade}</span>
              </div>
            ))}
          </div>

          {/* Google Maps embed */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126133.7!2d-35.0473546!3d-8.1509178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x23f7381c4c8c6783%3A0xff4ca5125bea44df!2sJC%20MONTAGENS%20-%20MONTADOR%20DE%20M%C3%93VEIS!5e0!3m2!1spt!2sbr!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Área de atendimento JC Montagem"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-amarelo">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-preto mb-4">
            Pronto para trabalhar com a JC Montagem?
          </h2>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-preto text-white font-bold px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors inline-flex items-center gap-2"
          >
            Entrar em contato
          </a>
        </div>
      </section>
    </div>
  )
}
