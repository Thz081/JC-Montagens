import Link from 'next/link'
import Image from 'next/image'
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <Image
          src="/logo/logojc.jpg"
          alt="JC Montagem"
          width={80}
          height={80}
          className="w-20 h-20 object-contain mx-auto mb-6"
        />

        <h1 className="text-8xl font-extrabold text-amarelo-escuro dark:text-amarelo mb-4">404</h1>
        <h2 className="text-2xl font-bold text-preto dark:text-white mb-4">Página não encontrada</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          A página que você está procurando não existe ou foi movida.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary justify-center">
            Voltar ao início
          </Link>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-700  hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 justify-center"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
