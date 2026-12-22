'use client'

import type { Metadata } from 'next'
import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Instagram, Send } from 'lucide-react'
import { EMPRESA, HORARIOS, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

// Note: metadata export won't work in client components - moved to layout or separate file
// export const metadata: Metadata = { ... }

interface FormData {
  nome: string
  telefone: string
  email: string
  mensagem: string
}

export default function ContatoPage() {
  const [form, setForm] = useState<FormData>({ nome: '', telefone: '', email: '', mensagem: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Erro ao enviar mensagem. Tente novamente.')
      } else {
        setSuccess(true)
        setForm({ nome: '', telefone: '', email: '', mensagem: '' })
      }
    } catch {
      setError('Erro de conexão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-preto py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Fale conosco</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Contato</h1>
          <p className="text-gray-400 text-lg">Entre em contato e agende seu serviço.</p>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-preto dark:text-white mb-6">Envie uma mensagem</h2>

              {success ? (
                <div role="status" className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="font-bold text-green-800 text-lg mb-2">Mensagem enviada!</h3>
                  <p className="text-green-700">Entraremos em contato em breve.</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 text-sm text-green-700 dark:text-green-400 underline"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contato-nome" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nome <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      id="contato-nome"
                      autoComplete="name"
                      value={form.nome}
                      onChange={(e) => setForm({ ...form, nome: e.target.value })}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo focus:border-transparent dark:bg-gray-800 dark:text-white"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <label htmlFor="contato-telefone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      id="contato-telefone"
                      autoComplete="tel"
                      value={form.telefone}
                      onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo focus:border-transparent dark:bg-gray-800 dark:text-white"
                      placeholder="(81) 99999-9999"
                    />
                  </div>

                  <div>
                    <label htmlFor="contato-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="contato-email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo focus:border-transparent dark:bg-gray-800 dark:text-white"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contato-mensagem" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Mensagem
                    </label>
                    <textarea
                      rows={4}
                      id="contato-mensagem"
                      value={form.mensagem}
                      onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amarelo focus:border-transparent resize-none dark:bg-gray-800 dark:text-white"
                      placeholder="Descreva o serviço que precisa..."
                    />
                  </div>

                  {error && (
                    <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-preto border-t-transparent rounded-full animate-spin" />
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" /> Enviar mensagem
                      </span>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    Ou fale diretamente pelo{' '}
                    <a
                      href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 dark:text-green-400 font-medium hover:underline"
                    >
                      WhatsApp
                    </a>
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-preto dark:text-white mb-6">Informações de contato</h2>

              <div className="space-y-4 mb-8">
                <a href={`tel:${EMPRESA.telefone1.replace(/\D/g, '')}`} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-amarelo-claro dark:hover:bg-gray-700 transition-colors">
                  <div className="w-10 h-10 bg-amarelo rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-preto" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Telefone 1</p>
                    <p className="font-semibold text-preto dark:text-white">{EMPRESA.telefone1}</p>
                  </div>
                </a>

                <a href={`tel:${EMPRESA.telefone2.replace(/\D/g, '')}`} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-amarelo-claro dark:hover:bg-gray-700 transition-colors">
                  <div className="w-10 h-10 bg-amarelo rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-preto" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Telefone 2</p>
                    <p className="font-semibold text-preto dark:text-white">{EMPRESA.telefone2}</p>
                  </div>
                </a>

                <a href={`mailto:${EMPRESA.email}`} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-amarelo-claro dark:hover:bg-gray-700 transition-colors">
                  <div className="w-10 h-10 bg-amarelo rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-preto" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="font-semibold text-preto dark:text-white">{EMPRESA.email}</p>
                  </div>
                </a>

                <a href={EMPRESA.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-amarelo-claro dark:hover:bg-gray-700 transition-colors">
                  <div className="w-10 h-10 bg-amarelo rounded-lg flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-preto" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Instagram</p>
                    <p className="font-semibold text-preto dark:text-white">{EMPRESA.instagram}</p>
                  </div>
                </a>
              </div>

              {/* Hours */}
              <div className="bg-preto rounded-xl p-6">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amarelo" /> Horários de atendimento
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">{HORARIOS.semana.label}</span>
                    <span className="text-white font-medium">{HORARIOS.semana.abertura} – {HORARIOS.semana.fechamento}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{HORARIOS.sabado.label}</span>
                    <span className="text-white font-medium">{HORARIOS.sabado.abertura} – {HORARIOS.sabado.fechamento}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{HORARIOS.domingo.label}</span>
                    <div className="text-right">
                      <span className="text-white font-medium">{HORARIOS.domingo.abertura} – {HORARIOS.domingo.fechamento}</span>
                      <p className="text-amarelo text-xs">+ R${HORARIOS.domingo.taxaAdicional} taxa adicional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126133.7!2d-35.0473546!3d-8.1509178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x23f7381c4c8c6783%3A0xff4ca5125bea44df!2sJC%20MONTAGENS%20-%20MONTADOR%20DE%20M%C3%93VEIS!5e0!3m2!1spt!2sbr!4v1"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização JC Montagem"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
