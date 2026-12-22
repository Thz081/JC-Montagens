'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { EMPRESA, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/montadores', label: 'Nossos Montadores' },
  { href: '/blog', label: 'Blog' },
  { href: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    if (!isOpen) return
    const fecharComEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', fecharComEsc)
    return () => document.removeEventListener('keydown', fecharComEsc)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-700 dark:border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/logo/logojc.jpg"
              alt="JC Montagem"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
              priority
            />
            <div className="hidden sm:block">
              <p className="font-bold text-preto dark:text-white text-lg leading-tight">JC Montagem</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">Seu móvel pronto, do jeito certo.</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 dark:text-gray-300 hover:text-preto dark:hover:text-white font-medium text-sm transition-colors duration-200 hover:underline decoration-amarelo decoration-2 underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${EMPRESA.telefone1.replace(/\D/g, '')}`}
              className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-preto dark:hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">{EMPRESA.telefone1}</span>
            </a>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
              aria-label="Alternar modo escuro"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amarelo" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
            <Link
              href="/agendamento"
              className="btn-primary text-sm py-2 px-4"
            >
              Agendar Agora
            </Link>
          </div>

          {/* Dark mode toggle + Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
              aria-label="Alternar modo escuro"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amarelo" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:bg-gray-800 transition-colors"
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              aria-controls="menu-principal"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="menu-principal" className="md:hidden border-t border-gray-100 dark:border-gray-700 dark:border-gray-800 py-4 space-y-2 bg-white dark:bg-gray-900">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-amarelo-claro dark:hover:bg-gray-700 hover:text-preto dark:hover:text-white rounded-lg font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-4 space-y-2">
              <a
                href={`tel:${EMPRESA.telefone1.replace(/\D/g, '')}`}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 py-2"
              >
                <Phone className="w-4 h-4" />
                {EMPRESA.telefone1}
              </a>
              <Link
                href="/agendamento"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full justify-center text-sm"
              >
                Agendar Agora
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
