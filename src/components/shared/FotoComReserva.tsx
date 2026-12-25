'use client'

import { useState, type ReactNode } from 'react'

interface Props {
  url: string | null | undefined
  descricao: string
  tamanho: number
  /** Aparece quando não há foto ou quando o endereço não abre. */
  reserva: ReactNode
}

export default function FotoComReserva({ url, descricao, tamanho, reserva }: Props) {
  const [quebrada, setQuebrada] = useState<string | null>(null)
  if (!url || quebrada === url) return reserva

  return (
    // As fotos vêm de qualquer endereço https, que o otimizador do Next não aceita.
    <img
      src={url}
      alt={descricao}
      width={tamanho}
      height={tamanho}
      className="w-full h-full object-cover"
      onError={() => setQuebrada(url)}
      ref={(imagem) => {
        // A foto pode falhar antes de o React assumir a página, e aí o onError não dispara.
        if (imagem?.complete && imagem.naturalWidth === 0) setQuebrada(url)
      }}
    />
  )
}
