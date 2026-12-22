export const EMPRESA = {
  nome: 'JC Montagem',
  slogan: 'Seu móvel pronto, do jeito certo.',
  telefone1: '(81) 98318-7475',
  telefone2: '(81) 99621-8186',
  whatsapp1: '5581983187475',
  whatsapp2: '5581996218186',
  email: 'contato@jcmontagemdemoveis.com',
  instagram: '@Jc_montagens_montadordemoveis',
  instagramUrl: 'https://instagram.com/Jc_montagens_montadordemoveis',
  googleMapsUrl: 'https://maps.app.goo.gl/9GA6D7NC6jN2D9FC8',
  avaliacoesGoogle: 107,
  notaGoogle: 5.0,
  cidades: ['Jaboatão dos Guararapes', 'Cabo de Santo Agostinho', 'Recife'],
}

export const HORARIOS = {
  semana: { abertura: '07:30', fechamento: '17:30', label: 'Seg–Sex' },
  sabado: { abertura: '08:00', fechamento: '16:00', label: 'Sábado' },
  domingo: { abertura: '08:00', fechamento: '12:00', label: 'Domingo', taxaAdicional: 20 },
}

export const CATEGORIAS: Record<string, string> = {
  quarto: 'Quarto',
  sala: 'Sala',
  cozinha: 'Cozinha',
  escritorio: 'Escritório',
  banheiro: 'Banheiro',
  area_varanda: 'Área e varanda',
  infantil: 'Infantil',
  outro: 'Outros',
}

export const AGENDAMENTO = {
  maxPorDia: 5,
  intervaloEntreServicosMin: 30,
  antecedenciaMinimaCancelamentoHoras: 24,
  taxaDomingo: 20,
}

export const CORES = {
  amarelo: '#FFCC00',
  preto: '#1A1A1A',
  branco: '#FFFFFF',
  amareloClaro: '#FFF3CD',
}

export const WHATSAPP_MESSAGES = {
  padrao: 'Olá! Vi o site da JC Montagem e gostaria de mais informações.',
  consultaPreco: (movel: string, cidade: string) =>
    `Olá! Vi o site da JC Montagem.\nGostaria de saber o valor para: *${movel}*\nCidade: ${cidade}\n\n Vou enviar uma foto do móvel em seguida.`,
  agendamento: (servico: string, data: string) =>
    `Olá! Já combinamos o valor do serviço e gostaria de agendar.\nServiço: *${servico}*\nData desejada: ${data}`,
  porServico: {
    'montagem-de-moveis': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *montagem de móveis*.\n\nProduto: \nBairro: \n\n Vou enviar uma foto do móvel em seguida.',
    'desmontagem-de-moveis': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *desmontagem de móveis*.\n\nProduto: \nBairro: \n\n Vou enviar uma foto do móvel em seguida.',
    'conserto-de-moveis': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *conserto de móveis*.\n\nProblema: \nBairro: \n\n Vou enviar uma foto do móvel com o problema em seguida.',
    'regulagem-de-moveis': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *regulagem de móveis*.\n\nBairro: ',
    'instalacao-de-cortinas': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *instalação de cortinas*.\n\nBairro: ',
    'fixacao-tv-parede': 'Olá! Vi o site da JC Montagem e gostaria de informações sobre *fixação de TV na parede*.\n\nTamanho da TV: \nBairro: ',
  } as Record<string, string>,
}

export const getWhatsAppUrl = (message: string, numero?: string) => {
  const num = numero || EMPRESA.whatsapp1
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`
}
