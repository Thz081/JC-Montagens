'use client'

import { useState, useEffect } from 'react'
import { Eye, Volume2, X } from 'lucide-react'

export function AccessibilityButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [fontSize, setFontSize] = useState('normal')
  const [contrast, setContrast] = useState(false)

  useEffect(() => {
    // Carregar preferências do localStorage
    const savedFontSize = localStorage.getItem('a11y-font-size') || 'normal'
    const savedContrast = localStorage.getItem('a11y-contrast') === 'true'

    setFontSize(savedFontSize)
    setContrast(savedContrast)

    // Aplicar preferências
    applyAccessibilitySettings(savedFontSize, savedContrast)
  }, [])

  const applyAccessibilitySettings = (size: string, highContrast: boolean) => {
    const html = document.documentElement

    // Remover classes anteriores
    html.classList.remove('font-large', 'font-small', 'high-contrast')

    // Aplicar novas classes
    if (size === 'large') {
      html.classList.add('font-large')
    } else if (size === 'small') {
      html.classList.add('font-small')
    }

    if (highContrast) {
      html.classList.add('high-contrast')
    }
  }

  const handleFontSize = (size: string) => {
    setFontSize(size)
    localStorage.setItem('a11y-font-size', size)
    applyAccessibilitySettings(size, contrast)
  }

  const handleContrast = (value: boolean) => {
    setContrast(value)
    localStorage.setItem('a11y-contrast', value.toString())
    applyAccessibilitySettings(fontSize, value)
  }

  const handleReset = () => {
    setFontSize('normal')
    setContrast(false)
    localStorage.removeItem('a11y-font-size')
    localStorage.removeItem('a11y-contrast')
    applyAccessibilitySettings('normal', false)
  }

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-amarelo text-black shadow-lg hover:bg-yellow-400 flex items-center justify-center transition-all"
        title="Acessibilidade"
        aria-label="Menu de acessibilidade"
        aria-expanded={isOpen}
      >
        <Eye className="w-6 h-6" />
      </button>

      {/* Painel de acessibilidade */}
      {isOpen && (
        <div className="fixed bottom-24 left-6 z-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-64">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Acessibilidade</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              aria-label="Fechar menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Tamanho da fonte */}
            <div>
              <p id="tamanho-fonte" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Tamanho da Fonte
              </p>
              <div role="group" aria-labelledby="tamanho-fonte" className="flex gap-2">
                <button
                  onClick={() => handleFontSize('small')}
                  aria-label="Fonte menor"
                  aria-pressed={fontSize === 'small'}
                  className={`px-3 py-1 rounded text-sm ${
                    fontSize === 'small'
                      ? 'bg-amarelo text-black'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  A-
                </button>
                <button
                  onClick={() => handleFontSize('normal')}
                  aria-label="Fonte normal"
                  aria-pressed={fontSize === 'normal'}
                  className={`px-3 py-1 rounded text-sm ${
                    fontSize === 'normal'
                      ? 'bg-amarelo text-black'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  A
                </button>
                <button
                  onClick={() => handleFontSize('large')}
                  aria-label="Fonte maior"
                  aria-pressed={fontSize === 'large'}
                  className={`px-3 py-1 rounded text-sm ${
                    fontSize === 'large'
                      ? 'bg-amarelo text-black'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  A+
                </button>
              </div>
            </div>

            {/* Alto contraste */}
            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={contrast}
                  onChange={(e) => handleContrast(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">Alto Contraste</span>
              </label>
            </div>

            {/* Resetar */}
            <button
              onClick={handleReset}
              className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              Resetar
            </button>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
            Suas preferências são salvas automaticamente.
          </p>
        </div>
      )}
    </>
  )
}
