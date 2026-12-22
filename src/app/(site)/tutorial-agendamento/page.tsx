import { Metadata } from 'next'
import Link from 'next/link'
import { PlayCircle, CheckCircle2, HelpCircle } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import { WHATSAPP_MESSAGES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Tutorial de Agendamento | JC Montagem',
  description: 'Aprenda como agendar seu serviço de montagem de móveis com a JC Montagem.',
}

const passos = [
  {
    numero: 1,
    titulo: 'Escolha seu serviço',
    descricao: 'Selecione o tipo de serviço que você precisa: montagem, desmontagem, conserto ou regulagem.',
  },
  {
    numero: 2,
    titulo: 'Informe seus dados',
    descricao: 'Preencha seu nome, telefone, email e endereço. Esses dados nos ajudam a confirmar seu agendamento.',
  },
  {
    numero: 3,
    titulo: 'Escolha a data e hora',
    descricao: 'Selecione a data e horário que melhor se adequa à sua disponibilidade.',
  },
  {
    numero: 4,
    titulo: 'Confirme o agendamento',
    descricao: 'Revise os dados e confirme. Você receberá uma mensagem de confirmação.',
  },
  {
    numero: 5,
    titulo: 'Aguarde nosso contato',
    descricao: 'Entraremos em contato para confirmar todos os detalhes do seu serviço.',
  },
  {
    numero: 6,
    titulo: 'Pronto!',
    descricao: 'No dia marcado, nossos montadores chegarão no horário combinado para realizar o serviço.',
  },
]

const faqs = [
  {
    pergunta: 'Como funciona o pagamento?',
    resposta: 'O pagamento é realizado após a conclusão do serviço. Aceitamos dinheiro, PIX e cartão de crédito/débito.',
  },
  {
    pergunta: 'Posso cancelar meu agendamento?',
    resposta: 'Sim! Você pode cancelar com até 24 horas de antecedência sem nenhuma penalidade.',
  },
  {
    pergunta: 'E se meu móvel não estiver na lista?',
    resposta: 'Sem problema! Oferecemos serviços customizados. Entre em contato conosco para um orçamento específico.',
  },
  {
    pergunta: 'Atendem nos fins de semana?',
    resposta: 'Sim, atendemos segunda a domingo. Consulte a disponibilidade ao agendar.',
  },
  {
    pergunta: 'Qual o prazo mínimo para agendar?',
    resposta: 'Você pode agendar com até 7 dias de antecedência. Para urgências, entre em contato por WhatsApp.',
  },
  {
    pergunta: 'O montador leva as ferramentas?',
    resposta: 'Sim! Nossos montadores chegam com todas as ferramentas necessárias para o serviço.',
  },
]

export default function TutorialAgendamentoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-b from-preto to-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Como agendar seu serviço
          </h1>
          <p className="text-xl text-gray-300">
            Siga nosso guia passo a passo para agendar sua montagem
          </p>
        </div>
      </section>

      {/* Passo a Passo */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Passo a Passo</h2>
          <div className="space-y-6">
            {passos.map((passo, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-amarelo text-preto flex items-center justify-center font-bold text-lg">
                    {passo.numero}
                  </div>
                  {idx < passos.length - 1 && (
                    <div className="w-1 h-20 bg-amarelo/30 mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{passo.titulo}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{passo.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vídeo Tutorial */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Vídeo Tutorial</h2>
          <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center">
            <div className="text-center">
              <PlayCircle className="w-20 h-20 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 font-medium">Em breve: vídeo tutorial completo</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                Quando o vídeo for gravado, ele aparecerá aqui
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-amarelo transition-colors cursor-pointer"
              >
                <summary className="flex items-center justify-between font-semibold text-gray-900 dark:text-white hover:text-amarelo transition-colors">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-amarelo flex-shrink-0" />
                    {faq.pergunta}
                  </span>
                  <span className="text-amarelo group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="text-gray-600 dark:text-gray-400 mt-4 ml-8">{faq.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-preto to-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para agendar?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Escolha uma das opções abaixo para começar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/agendamento"
              className="inline-flex items-center justify-center gap-2 bg-amarelo text-black hover:bg-yellow-400 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <CheckCircle2 className="w-5 h-5" />
              Agendar Online
            </Link>
            <a
              href={`https://wa.me/5581983187475?text=${encodeURIComponent(WHATSAPP_MESSAGES.padrao)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-preto hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
            >
              Falar via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
