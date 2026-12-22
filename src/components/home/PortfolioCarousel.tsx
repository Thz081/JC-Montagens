'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Trabalho } from '@/lib/portfolio'

export default function PortfolioCarousel({ trabalhos }: { trabalhos: Trabalho[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex((i) => (i !== null ? (i - 1 + trabalhos.length) % trabalhos.length : null))
  const nextImage = () => setLightboxIndex((i) => (i !== null ? (i + 1) % trabalhos.length : null))

  const aberto = lightboxIndex !== null
  useEffect(() => {
    if (!aberto) return
    const total = trabalhos.length
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i !== null ? (i - 1 + total) % total : null))
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i !== null ? (i + 1) % total : null))
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, trabalhos.length])

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amarelo-escuro dark:text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Nossos trabalhos</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-preto dark:text-white mb-4">Feitos por nós</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Veja alguns dos projetos que realizamos para nossos clientes.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {trabalhos.map((item, index) => (
            <button
              key={item.id}
              onClick={() => openLightbox(index)}
              aria-label={`Ampliar ${item.titulo}, ${item.clienteCidade}`}
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer bg-gray-200 dark:bg-gray-700"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end p-3">
                <div className="text-left">
                  <p className="text-white font-semibold text-sm">{item.titulo}</p>
                  <p className="text-gray-300 text-xs">{item.clienteCidade}</p>
                </div>
              </div>
              <img
                src={item.fotoDestaque ?? ''}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/portfolio" className="btn-secondary inline-flex items-center gap-2">
            Ver portfólio completo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={trabalhos[lightboxIndex].titulo}
          onClick={closeLightbox}
        >
          <button
            autoFocus
            aria-label="Fechar"
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 text-white hover:text-amarelo transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            aria-label="Trabalho anterior"
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            className="absolute left-4 z-10 text-white hover:text-amarelo transition-colors"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={trabalhos[lightboxIndex].fotoDestaque ?? ''}
              alt={trabalhos[lightboxIndex].titulo}
              className="w-full max-h-[80vh] object-contain"
            />
            <figcaption className="text-center text-white mt-3">
              {trabalhos[lightboxIndex].titulo}
              {trabalhos[lightboxIndex].clienteCidade && ` · ${trabalhos[lightboxIndex].clienteCidade}`}
            </figcaption>
          </figure>
          <button
            aria-label="Próximo trabalho"
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            className="absolute right-4 z-10 text-white hover:text-amarelo transition-colors"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </section>
  )
}
