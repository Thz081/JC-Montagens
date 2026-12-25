import { Edit, ToggleLeft, ToggleRight, Trash2 } from 'lucide-react'

interface Props {
  nome: string
  ativo: boolean | null
  aoEditar: () => void
  aoAlternar: () => void
  aoApagar: () => void
}

const estilo = 'p-2 rounded-lg hover:bg-gray-100 transition-colors'

export default function AcoesDoItem({ nome, ativo, aoEditar, aoAlternar, aoApagar }: Props) {
  const Chave = ativo ? ToggleRight : ToggleLeft
  const acaoAtivo = ativo ? 'Desativar' : 'Ativar'
  return (
    <div className="flex items-center justify-end">
      <button onClick={aoEditar} title="Editar" aria-label={`Editar ${nome}`} className={`${estilo} text-blue-600`}>
        <Edit className="w-4 h-4" />
      </button>
      <button
        onClick={aoAlternar}
        title={acaoAtivo}
        aria-label={`${acaoAtivo} ${nome}`}
        className={`${estilo} ${ativo ? 'text-green-600' : 'text-gray-500'}`}
      >
        <Chave className="w-4 h-4" />
      </button>
      <button onClick={aoApagar} title="Apagar" aria-label={`Apagar ${nome}`} className={`${estilo} text-red-600`}>
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}

/** Etiqueta verde ou amarela para sim, cinza para não. */
export function Etiqueta({ ligada, sim, nao, cor = 'bg-green-100 text-green-800' }: { ligada: boolean | null; sim: string; nao: string; cor?: string }) {
  return (
    <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${ligada ? cor : 'bg-gray-100 text-gray-600'}`}>
      {ligada ? sim : nao}
    </span>
  )
}
