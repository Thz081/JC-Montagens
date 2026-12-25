import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import AdminSidebar from '@/components/layout/AdminSidebar'
import MobileAdminHeader from '@/components/layout/MobileAdminHeader'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    // O painel é sempre claro, mesmo com o modo escuro do site ligado.
    <div className="flex h-dvh overflow-hidden text-gray-900 [color-scheme:light]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-shrink-0 bg-preto">
        <AdminSidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <MobileAdminHeader />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-100">
          <div className="p-4 lg:p-6">{children}</div>
        </div>
      </main>
    </div>
  )
}
