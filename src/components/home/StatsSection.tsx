import { Star, Users, MapPin, Award } from 'lucide-react'
import { EMPRESA } from '@/lib/constants'

const stats = [
  {
    icon: Star,
    value: `${EMPRESA.avaliacoesGoogle}+`,
    label: 'Avaliações 5 estrelas',
  },
  {
    icon: Users,
    value: '500+',
    label: 'Clientes atendidos',
  },
  {
    icon: MapPin,
    value: '3',
    label: 'Cidades atendidas',
  },
  {
    icon: Award,
    value: '5',
    label: 'Anos de experiência',
  },
]

export default function StatsSection() {
  return (
    <section className="bg-amarelo py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center gap-2"
              >
                <div className="w-12 h-12 bg-preto/10 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-preto" />
                </div>
                <p className="text-4xl font-extrabold text-preto">{stat.value}</p>
                <p className="text-preto/70 font-medium text-sm">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
