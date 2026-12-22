'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIAS } from '@/lib/constants'
import type { Trabalho } from '@/lib/portfolio'

export default function GaleriaPortfolio({ trabalhos }: { trabalhos: Trabalho[] }) {
  const [categoria, setCategoria] = useState<string | null>(null)
  const usadas = Object.keys(CATEGORIAS).filter((c) => trabalhos.some((t) => t.categoria === c))
  const visiveis = categoria ? trabalhos.filter((t) => t.categoria === categoria) : trabalhos

  return (
    <>
      {usadas.length > 1 && (
        <div role="group" aria-label="Filtrar por ambiente" className="flex flex-wrap gap-2 justify-center mb-10">
          {[null, ...usadas].map((c) => (
            <button
              key={c ?? 'todos'}
              onClick={() => setCategoria(c)}
              aria-pressed={categoria === c}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                categoria === c
                  ? 'bg-amarelo text-preto'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-amarelo-claro dark:hover:bg-gray-700'
              }`}
            >
              {c ? CATEGORIAS[c] : 'Todos'}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiveis.map((trabalho) => (
          <li key={trabalho.id}>
            <Link
              href={`/portfolio/${trabalho.slug}`}
              className="block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <img
                src={trabalho.fotoDestaque ?? ''}
                alt=""
                loading="lazy"
                className="w-full aspect-[4/3] object-cover bg-gray-200 dark:bg-gray-700"
              />
              <span className="block p-4">
                <span className="block font-bold text-preto dark:text-white">{trabalho.titulo}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {[trabalho.categoria && CATEGORIAS[trabalho.categoria], trabalho.clienteCidade].filter(Boolean).join(' · ')}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
