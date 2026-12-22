import type { Metadata } from 'next'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Portfólio de Trabalhos',
  description: 'Veja nossos trabalhos de montagem de móveis realizados em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.',
}

const categorias = ['Todos', 'Quarto', 'Sala', 'Cozinha', 'Escritório', 'Banheiro', 'Infantil']

// Placeholder items
const portfolioItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  titulo: `Projeto ${i + 1}`,
  slug: `projeto-${i + 1}`,
  categoria: categorias[Math.floor(Math.random() * (categorias.length - 1)) + 1],
  cidade: ['Jaboatão dos Guararapes', 'Recife', 'Cabo de Santo Agostinho'][i % 3],
  dataServico: '2026-01-15',
}))

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Resultados reais</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Portfólio</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Confira alguns dos trabalhos que realizamos para nossos clientes em Pernambuco.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categorias.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === 'Todos'
                    ? 'bg-amarelo text-preto'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-amarelo-claro dark:hover:bg-gray-700 hover:text-preto dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
                style={{ height: `${200 + (item.id % 3) * 80}px` }}
              >
                <div className="w-full h-full bg-gradient-to-br from-gray-200 dark:from-gray-700 to-gray-300 dark:to-gray-800 flex flex-col items-center justify-center p-4 relative">
                  <div className="absolute inset-0 bg-preto/0 group-hover:bg-preto/40 transition-colors duration-300 flex items-end p-3">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white font-semibold text-sm">{item.titulo}</p>
                      <p className="text-gray-300 text-xs">{item.categoria} · {item.cidade}</p>
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm font-medium">{item.categoria}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Mostrando 12 de 12 projetos</p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Quero um serviço igual → WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
