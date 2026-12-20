import { Clock, Shirt, Wrench, Calendar, MessageCircle, Star } from 'lucide-react'

const diferenciais = [
  {
    icon: Clock,
    titulo: 'Pontualidade garantida',
    descricao: 'Respeitamos o seu tempo. Chegamos no horário combinado.',
  },
  {
    icon: Shirt,
    titulo: 'Profissionais uniformizados',
    descricao: 'Equipe identificada e apresentável para sua segurança.',
  },
  {
    icon: Wrench,
    titulo: 'Ferramentas adequadas',
    descricao: 'Utilizamos ferramentas profissionais para cada tipo de serviço.',
  },
  {
    icon: Calendar,
    titulo: 'Atendemos fins de semana',
    descricao: 'Disponíveis sábados e domingos para sua comodidade.',
  },
  {
    icon: MessageCircle,
    titulo: 'Orçamento sem compromisso',
    descricao: 'Consulte o valor antes de agendar, sem pressão.',
  },
  {
    icon: Star,
    titulo: '107 avaliações 5 estrelas',
    descricao: 'Nota máxima no Google. Qualidade comprovada pelos clientes.',
  },
]

export default function DiferenciaisSection() {
  return (
    <section className="py-16 bg-preto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Por que nos escolher</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Nossos diferenciais
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Mais de 5 anos servindo Pernambuco com qualidade e compromisso.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diferenciais.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-gray-900 rounded-xl border border-gray-800 hover:border-amarelo/50 transition-colors duration-200"
              >
                <div className="w-10 h-10 bg-amarelo/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amarelo" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                    <span className="text-amarelo">✓</span> {item.titulo}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.descricao}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
