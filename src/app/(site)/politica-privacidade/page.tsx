import type { Metadata } from 'next'
import { EMPRESA } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de privacidade da JC Montagem.',
  robots: { index: false, follow: false },
}

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-preto dark:text-white mb-8">Política de Privacidade</h1>

        <div className="prose prose-gray max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">1. Informações que coletamos</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Coletamos informações que você nos fornece diretamente, como nome, telefone e email ao preencher formulários de contato em nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">2. Como usamos suas informações</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Utilizamos suas informações para: responder às suas solicitações de orçamento, agendar serviços, enviar confirmações e melhorar nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">3. Compartilhamento de informações</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">4. Segurança</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações pessoais contra acesso não autorizado.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">5. Seus direitos</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Você tem o direito de acessar, corrigir ou excluir suas informações pessoais. Entre em contato pelo email {EMPRESA.email}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-preto dark:text-white mb-3">6. Contato</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Para dúvidas sobre esta política, entre em contato: {EMPRESA.email}
            </p>
          </section>

          <p className="text-gray-600 dark:text-gray-400 text-sm">Última atualização: março de 2026</p>
        </div>
      </div>
    </div>
  )
}
