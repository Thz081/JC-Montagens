import { EMPRESA, HORARIOS } from '@/lib/constants'

const empresa = [
  ['Nome', EMPRESA.nome],
  ['WhatsApp', EMPRESA.telefone1],
  ['Telefone 2', EMPRESA.telefone2],
  ['E-mail', EMPRESA.email],
  ['Instagram', EMPRESA.instagram],
  ['Cidades', EMPRESA.cidades.join(', ')],
]

const horarios = Object.values(HORARIOS).map((dia) => [dia.label, `${dia.abertura} às ${dia.fechamento}`])

function Quadro({ titulo, linhas }: { titulo: string; linhas: string[][] }) {
  return (
    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="font-bold text-gray-900 mb-4">{titulo}</h2>
      <dl className="divide-y divide-gray-100 text-sm">
        {linhas.map(([rotulo, valor]) => (
          <div key={rotulo} className="py-2 grid grid-cols-[7rem_minmax(0,1fr)] gap-4">
            <dt className="text-gray-500">{rotulo}</dt>
            <dd className="text-gray-900 break-words">{valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function AdminConfiguracoesPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <p className="text-gray-500 text-sm mt-1">Dados que o site usa hoje</p>
      </div>

      <p className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-900">
        Estes dados ainda não podem ser mudados por aqui. Para trocar telefone, horário ou a senha do painel, fale com
        quem cuida do site.
      </p>

      <div className="space-y-6">
        <Quadro titulo="Empresa" linhas={empresa} />
        <Quadro titulo="Horários de atendimento" linhas={horarios} />
      </div>
    </div>
  )
}
