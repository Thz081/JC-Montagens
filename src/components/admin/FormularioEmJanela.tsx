'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import Aviso from './Aviso'

interface Props {
  titulo: string
  erro: string
  salvando: boolean
  aoSalvar: () => void
  aoFechar: () => void
  children: ReactNode
}

/** Janela do navegador: prende o foco e fecha com Esc sem código extra. */
export default function FormularioEmJanela({ titulo, erro, salvando, aoSalvar, aoFechar, children }: Props) {
  const janela = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!janela.current?.open) janela.current?.showModal()
  }, [])

  useEffect(() => {
    janela.current?.querySelector<HTMLElement>('[aria-invalid]')?.focus()
  }, [erro])

  return (
    <dialog
      ref={janela}
      onClose={aoFechar}
      aria-labelledby="titulo-da-janela"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] rounded-2xl bg-white text-gray-900 p-0 backdrop:bg-black/50"
    >
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          aoSalvar()
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
          <h2 id="titulo-da-janela" className="text-xl font-bold">{titulo}</h2>
          <button type="button" onClick={aoFechar} aria-label="Fechar" className="p-1 text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">
          <Aviso texto={erro} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              disabled={salvando}
              className="flex-1 bg-amarelo text-black font-medium py-2 rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50"
            >
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
            <button
              type="button"
              onClick={aoFechar}
              className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </dialog>
  )
}
