import { useId } from 'react'

const estilo =
  'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-amarelo aria-[invalid=true]:border-red-600'

interface CampoProps {
  rotulo: string
  valor: string
  aoMudar: (valor: string) => void
  tipo?: 'text' | 'url' | 'numero' | 'preco'
  obrigatorio?: boolean
  erro?: string
  dica?: string
  exemplo?: string
  linhas?: number
  /** Opções no formato valor: nome. Com elas, o campo vira uma lista. */
  opcoes?: Record<string, string>
  largo?: boolean
}

/** Campo do painel com rótulo, dica e erro ligados para o leitor de tela. */
export default function Campo({
  rotulo, valor, aoMudar, tipo = 'text', obrigatorio, erro, dica, exemplo, linhas, opcoes, largo,
}: CampoProps) {
  const id = useId()
  const comum = {
    id,
    value: valor,
    onChange: (e: { target: { value: string } }) => aoMudar(e.target.value),
    className: estilo,
    'aria-required': obrigatorio,
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': erro || dica ? `${id}-ajuda` : undefined,
  }

  return (
    <div className={largo ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {rotulo}
        {obrigatorio && ' *'}
      </label>
      {opcoes ? (
        <select {...comum}>
          {Object.entries(opcoes).map(([chave, nome]) => (
            <option key={chave} value={chave}>{nome}</option>
          ))}
        </select>
      ) : linhas ? (
        <textarea {...comum} rows={linhas} placeholder={exemplo} />
      ) : (
        <input
          {...comum}
          type={tipo === 'url' ? 'url' : 'text'}
          inputMode={tipo === 'numero' ? 'numeric' : tipo === 'preco' ? 'decimal' : undefined}
          placeholder={exemplo}
        />
      )}
      {(erro || dica) && (
        <p id={`${id}-ajuda`} className={`mt-1 text-xs ${erro ? 'text-red-700' : 'text-gray-500'}`}>
          {erro || dica}
        </p>
      )}
    </div>
  )
}

export function Marcacao({ rotulo, valor, aoMudar }: { rotulo: string; valor: boolean; aoMudar: (valor: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
      <input
        type="checkbox"
        checked={valor}
        onChange={(e) => aoMudar(e.target.checked)}
        className="w-4 h-4 accent-amarelo"
      />
      {rotulo}
    </label>
  )
}
