interface PageHeroProps {
  etiqueta?: string
  titulo: string
  descricao?: string
  children?: React.ReactNode
}

/** Cabeçalho das páginas internas, com a oficina ao fundo. */
export default function PageHero({ etiqueta, titulo, descricao, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-preto border-b-4 border-amarelo py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-preto/70" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {etiqueta && (
          <p className="text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» {etiqueta}</p>
        )}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 text-balance">{titulo}</h1>
        {descricao && <p className="text-gray-200 text-lg max-w-2xl mx-auto">{descricao}</p>}
        {children}
      </div>
    </section>
  )
}
