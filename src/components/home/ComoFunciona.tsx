const passos = [
  {
    numero: '01',
    titulo: 'Escolha o serviço',
    descricao: 'Encontre o móvel ou serviço que precisa no nosso catálogo completo.',
  },
  {
    numero: '02',
    titulo: 'Consulte o montador',
    descricao: 'Fale via WhatsApp e confirme o valor antes de agendar.',
  },
  {
    numero: '03',
    titulo: 'Agende online',
    descricao: 'Escolha data e horário disponível diretamente pelo site.',
  },
  {
    numero: '04',
    titulo: 'Móvel pronto!',
    descricao: 'Serviço realizado com qualidade, pontualidade e garantia.',
  },
]

export default function ComoFunciona() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amarelo-escuro dark:text-amarelo font-bold text-sm uppercase tracking-wider mb-2">» Simples e rápido</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-preto dark:text-white mb-4">Como funciona?</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            Em poucos passos, seu móvel estará montado com qualidade profissional.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {passos.map((passo, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              {/* Connector line */}
              {index < passos.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-amarelo/30 z-0" />
              )}

              {/* Number circle */}
              <div className="relative z-10 w-16 h-16 bg-amarelo rounded-full flex items-center justify-center mb-4 shadow-lg">
                <span className="text-preto font-extrabold text-xl">{passo.numero}</span>
              </div>

              <h3 className="font-bold text-preto dark:text-white text-lg mb-2">{passo.titulo}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{passo.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
