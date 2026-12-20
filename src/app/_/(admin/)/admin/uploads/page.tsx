'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Upload, Image as ImageIcon, Info } from 'lucide-react'

interface ConfigItem {
  chave: string
  label: string
  descricao: string
  valor: string | null
  tipo: 'logo' | 'pessoa' | 'hero' | 'equipe'
}

const UPLOAD_CONFIGS: Omit<ConfigItem, 'valor'>[] = [
  {
    chave: 'logo_url',
    label: 'Logo da Empresa',
    descricao: 'Exibida no header e rodapé do site',
    tipo: 'logo',
  },
  {
    chave: 'sobre_foto_equipe_url',
    label: 'Foto da Equipe',
    descricao: 'Exibida na página Sobre',
    tipo: 'equipe',
  },
  {
    chave: 'montador_josinaldo_foto_url',
    label: 'Foto — Josinaldo Alves Correia',
    descricao: 'Exibida na página Nossos Montadores',
    tipo: 'pessoa',
  },
  {
    chave: 'montador_thiago_foto_url',
    label: 'Foto — Thiago Vinicius De Brito Correia',
    descricao: 'Exibida na página Nossos Montadores',
    tipo: 'pessoa',
  },
]

export default function UploadsPage() {
  const [configs, setConfigs] = useState<ConfigItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [urlInputs, setUrlInputs] = useState<Record<string, string>>({})

  useEffect(() => {
    fetch('/api/admin/configuracoes')
      .then((r) => r.json())
      .then((data) => {
        const mapped = UPLOAD_CONFIGS.map((cfg) => ({
          ...cfg,
          valor: data.find((d: any) => d.chave === cfg.chave)?.valor ?? null,
        }))
        setConfigs(mapped)
        const inputs: Record<string, string> = {}
        mapped.forEach((m) => { inputs[m.chave] = m.valor ?? '' })
        setUrlInputs(inputs)
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async (chave: string) => {
    setSaving(chave)
    await fetch('/api/admin/configuracoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chave, valor: urlInputs[chave] }),
    })
    setConfigs((prev) =>
      prev.map((c) => (c.chave === chave ? { ...c, valor: urlInputs[chave] } : c))
    )
    setSaving(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-amarelo border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Central de Uploads</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Gerencie as fotos e imagens do site
        </p>
      </div>

      {/* Aviso Uploadthing */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6 flex gap-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
            Como adicionar fotos
          </p>
          <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
            Por enquanto, hospede a imagem em qualquer serviço (Google Drive, ImgBB, Cloudinary)
            e cole a URL pública abaixo. O upload direto será ativado após configurar
            UPLOADTHING_SECRET e UPLOADTHING_APP_ID no .env.
          </p>
        </div>
      </div>

      {/* Aviso vídeo hero */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8 flex gap-3">
        <Info className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
            Vídeo de fundo da Hero Section
          </p>
          <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
            Para ativar o vídeo de fundo, coloque o arquivo{' '}
            <code className="bg-yellow-100 dark:bg-yellow-800 px-1 rounded">hero-bg.mp4</code>{' '}
            na pasta <code className="bg-yellow-100 dark:bg-yellow-800 px-1 rounded">/public/videos/</code>.
            Tamanho máximo recomendado: <strong>8MB</strong>, formato H.264/MP4.
            Comprima com HandBrake antes de usar.
          </p>
        </div>
      </div>

      {/* Cards de upload */}
      <div className="space-y-6">
        {configs.map((cfg) => (
          <div
            key={cfg.chave}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-start gap-4">
              {/* Preview */}
              <div className={`flex-shrink-0 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center ${cfg.tipo === 'pessoa' ? 'w-20 h-20 rounded-full' : 'w-20 h-20'}`}>
                {cfg.valor ? (
                  <Image
                    src={cfg.valor}
                    alt={cfg.label}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                    onError={() => {}}
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                )}
              </div>

              {/* Info + Input */}
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white">{cfg.label}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{cfg.descricao}</p>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://exemplo.com/foto.jpg"
                    value={urlInputs[cfg.chave] ?? ''}
                    onChange={(e) =>
                      setUrlInputs((prev) => ({ ...prev, [cfg.chave]: e.target.value }))
                    }
                    className="flex-1 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amarelo"
                  />
                  <button
                    onClick={() => handleSave(cfg.chave)}
                    disabled={saving === cfg.chave}
                    className="bg-amarelo text-preto font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors text-sm disabled:opacity-50 flex items-center gap-2"
                  >
                    {saving === cfg.chave ? (
                      <div className="w-4 h-4 border-2 border-preto border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    Salvar
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
