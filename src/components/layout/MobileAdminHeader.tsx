'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import AdminSidebar from './AdminSidebar'

export default function MobileAdminHeader() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
        <p className="text-lg font-bold text-gray-900">JC Montagem</p>
        <button
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={sidebarOpen}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6 text-gray-900" />
        </button>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          {/* Drawer */}
          <div className="fixed left-0 top-0 h-screen w-64 bg-preto text-white z-50 lg:hidden overflow-y-auto">
            <div className="p-4 flex items-center justify-between border-b border-gray-800">
              <h2 className="font-bold text-white">Menu</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                aria-label="Fechar menu"
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div onClick={() => setSidebarOpen(false)}>
              <AdminSidebar />
            </div>
          </div>
        </>
      )}
    </>
  )
}
