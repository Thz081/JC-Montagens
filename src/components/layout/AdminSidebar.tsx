'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Calendar,
  Package,
  Wrench,
  Image as ImageIcon,
  FileText,
  Star,
  Clock,
  Settings,
  MessageSquare,
  Upload,
  LogOut,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/agendamentos', label: 'Agendamentos', icon: Calendar },
  { href: '/admin/moveis', label: 'Móveis', icon: Package },
  { href: '/admin/servicos', label: 'Serviços', icon: Wrench },
  { href: '/admin/portfolio', label: 'Portfólio', icon: ImageIcon },
  { href: '/admin/blog', label: 'Blog', icon: FileText },
  { href: '/admin/avaliacoes', label: 'Avaliações', icon: Star },
  { href: '/admin/contatos', label: 'Contatos', icon: MessageSquare },
  { href: '/admin/horarios', label: 'Horários', icon: Clock },
  { href: '/admin/uploads', label: 'Uploads', icon: Upload },
  { href: '/admin/configuracoes', label: 'Configurações', icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <aside className="w-64 min-h-screen bg-preto text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link href="/admin" className="flex items-center gap-3">
          <Image
            src="/logo/logojc.png"
            alt="JC Montagem"
            width={40}
            height={40}
                   className="w-15 h-15 object-contain drop-shadow-lg"
          />
          <div>
            <p className="font-bold text-white text-sm">JC Montagem</p>
            <p className="text-xs text-gray-400">Painel Admin</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href, item.exact)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active
                  ? 'bg-amarelo text-preto'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight className="w-3 h-3" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <Link
          href="/"
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-2 transition-colors"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          Ver site público
        </Link>
        <form action="/api/auth/signout" method="POST">
          <button
            type="submit"
            className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </form>
      </div>
    </aside>
  )
}
