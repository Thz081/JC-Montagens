'use client'

import { useCallback, useEffect, useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import Aviso from '@/components/admin/Aviso'
import Campo from '@/components/admin/Campo'
import FotoComReserva from '@/components/shared/FotoComReserva'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { pedir } from '@/lib/painel'

const FOTOS = [
  { chave: 'montador_josinaldo_foto_url', nome: 'Josinaldo Alves Correia' },
  { chave: 'montador_thiago_foto_url', nome: 'Thiago Vinicius De Brito Correia' },
]

type Enderecos = Record<string, string>

export default function AdminUploadsPage() {
  const [salvos, setSalvos] = useState<Enderecos | null>(null)
  const [digitados, setDigitados] = useState<Enderecos>({})
  const [erros, setErros] = useState<Enderecos>({})
  const [salvando, setSalvando] = useState('')
  const [aviso, setAviso] = useState('')

  const carregar = useCallback(async () => {
    const resposta = await pedir<{ chave: string; valor: string | null }[]>('/api/admin/configuracoes')
    if (!resposta.ok) return setAviso(resposta.error ?? '')
    const valores = Object.fromEntries(resposta.data?.map((c) => [c.chave, c.valor ?? '']) ?? [])
    setSalvos(valores)
    setDigitados(valores)
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  const salvar = async (chave: string) => {
    const valor = (digitados[chave] ?? '').trim()
    setSalvando(chave)
    const resposta = await pedir('/api/admin/configuracoes', 'POST', { [chave]: valor })
    setSalvando('')
    setErros({ ...erros, [chave]: resposta.campos?.[chave] ?? '' })
    setAviso(resposta.campos ? '' : resposta.error ?? '')
    if (resposta.ok) setSalvos({ ...salvos, [chave]: valor })
  }

  if (!salvos) return aviso ? <Aviso texto={aviso} /> : <LoadingSpinner />

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Fotos dos montadores</h1>
        <p className="text-gray-500 text-sm mt-1">Aparecem na página Nossos Montadores</p>
      </div>

      <Aviso texto={aviso} />

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-900">
        <p className="font-medium">Como adicionar uma foto</p>
        <p className="mt-1">
          Envie a imagem para um site de hospedagem, como ImgBB ou Cloudinary, e cole aqui o endereço direto dela.
          Ele começa com https:// e costuma terminar em .jpg, .png ou .webp. Link de compartilhamento do Google Drive
          não funciona. Se a prévia aparecer, a foto está certa.
        </p>
      </div>

      <div className="space-y-6">
        {FOTOS.map(({ chave, nome }) => {
          const digitado = (digitados[chave] ?? '').trim()
          const mudou = digitado !== (salvos[chave] ?? '')
          return (
            <form
              key={chave}
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                salvar(chave)
              }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4"
            >
              <div className="w-20 h-20 shrink-0 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                <FotoComReserva
                  url={digitado.startsWith('https://') ? digitado : null}
                  descricao={`Prévia da foto de ${nome}`}
                  tamanho={80}
                  reserva={<ImageIcon className="w-8 h-8 text-gray-400" />}
                />
              </div>
              <div className="flex-1 min-w-0">
                <Campo
                  rotulo={nome}
                  tipo="url"
                  exemplo="https://exemplo.com/foto.jpg"
                  valor={digitados[chave] ?? ''}
                  erro={erros[chave]}
                  aoMudar={(valor) => setDigitados({ ...digitados, [chave]: valor })}
                />
                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={!mudou || salvando === chave}
                    className="bg-amarelo text-preto font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm disabled:opacity-50"
                  >
                    {salvando === chave ? 'Salvando...' : 'Salvar'}
                  </button>
                  <span role="status" className="text-sm text-gray-600">
                    {mudou ? 'Falta salvar' : salvos[chave] ? 'Foto salva' : 'Sem foto'}
                  </span>
                </div>
              </div>
            </form>
          )
        })}
      </div>
    </div>
  )
}
