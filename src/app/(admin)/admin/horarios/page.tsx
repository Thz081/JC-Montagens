'use client'

import { useState } from 'react'
import { Clock, Save } from 'lucide-react'

const DIAS = [
  { key: 'segunda', label: 'Segunda-feira' },
  { key: 'terca', label: 'Terça-feira' },
  { key: 'quarta', label: 'Quarta-feira' },
  { key: 'quinta', label: 'Quinta-feira' },
  { key: 'sexta', label: 'Sexta-feira' },
  { key: 'sabado', label: 'Sábado' },
  { key: 'domingo', label: 'Domingo' },
]

const HORARIOS_PADRAO: Record<string, { abertura: string; fechamento: string; ativo: boolean }> = {
  segunda: { abertura: '07:30', fechamento: '17:30', ativo: true },
  terca: { abertura: '07:30', fechamento: '17:30', ativo: true },
  quarta: { abertura: '07:30', fechamento: '17:30', ativo: true },
  quinta: { abertura: '07:30', fechamento: '17:30', ativo: true },
  sexta: { abertura: '07:30', fechamento: '17:30', ativo: true },
  sabado: { abertura: '08:00', fechamento: '16:00', ativo: true },
  domingo: { abertura: '08:00', fechamento: '12:00', ativo: true },
}

export default function AdminHorariosPage() {
  const [horarios, setHorarios] = useState(HORARIOS_PADRAO)
  const [saved, setSaved] = useState(false)

  const handleChange = (dia: string, field: string, value: string | boolean) => {
    setHorarios((prev) => ({
      ...prev,
      [dia]: { ...prev[dia], [field]: value },
    }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Horários de Atendimento</h1>
        <p className="text-gray-500 text-sm mt-1">Configure os horários de disponibilidade para agendamentos</p>
      </div>

      <form onSubmit={handleSave}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amarelo" />
            <h2 className="font-semibold text-gray-900">Horários por dia da semana</h2>
          </div>

          <div className="divide-y divide-gray-50">
            {DIAS.map((dia) => (
              <div key={dia.key} className="px-6 py-4 flex items-center gap-4">
                <div className="flex items-center gap-3 w-44">
                  <input
                    type="checkbox"
                    id={`ativo-${dia.key}`}
                    checked={horarios[dia.key].ativo}
                    onChange={(e) => handleChange(dia.key, 'ativo', e.target.checked)}
                    className="w-4 h-4 accent-amarelo"
                  />
                  <label htmlFor={`ativo-${dia.key}`} className="text-sm font-medium text-gray-700">
                    {dia.label}
                  </label>
                </div>

                {horarios[dia.key].ativo ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="time"
                      value={horarios[dia.key].abertura}
                      onChange={(e) => handleChange(dia.key, 'abertura', e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    />
                    <span className="text-gray-400 text-sm">até</span>
                    <input
                      type="time"
                      value={horarios[dia.key].fechamento}
                      onChange={(e) => handleChange(dia.key, 'fechamento', e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo"
                    />
                    {dia.key === 'domingo' && (
                      <span className="text-xs text-orange-600 font-medium bg-orange-50 px-2 py-1 rounded-full">
                        +R$20 taxa domingo
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-sm text-gray-400 italic">Fechado</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button type="submit" className="flex items-center gap-2 bg-amarelo text-preto font-semibold px-6 py-2.5 rounded-lg hover:bg-yellow-400 transition-colors">
            <Save className="w-4 h-4" /> Salvar horários
          </button>
          {saved && (
            <span className="text-green-600 text-sm font-medium">✓ Horários salvos!</span>
          )}
        </div>
      </form>
    </div>
  )
}
