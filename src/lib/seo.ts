import type { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://jcmontagemdemoveis.com'),
  title: {
    default: 'JC Montagem | Montador de Móveis em Jaboatão, Recife e Cabo',
    template: '%s | JC Montagem',
  },
  description:
    'Montagem e desmontagem de móveis profissional em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho. 107 avaliações 5 estrelas no Google. Agende online!',
  keywords: [
    'montador de móveis Jaboatão dos Guararapes',
    'montagem de móveis Recife',
    'montador de móveis Cabo de Santo Agostinho',
    'montagem de guarda-roupa Recife',
    'montagem de cozinha Jaboatão',
    'desmontagem de móveis PE',
    'conserto de móveis Recife',
    'JC Montagem',
    'montador de móveis pernambuco',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://jcmontagemdemoveis.com',
    siteName: 'JC Montagem',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'JC Montagem' }],
  },
  robots: { index: true, follow: true },
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'JC Montagem',
  description:
    'Empresa de montagem e desmontagem de móveis em Jaboatão dos Guararapes, Recife e Cabo de Santo Agostinho.',
  url: 'https://jcmontagemdemoveis.com',
  telephone: ['(81) 98318-7475', '(81) 99621-8186'],
  email: 'contato@jcmontagemdemoveis.com',
  image: 'https://jcmontagemdemoveis.com/logo/logojc.png',
  priceRange: 'R$',
  currenciesAccepted: 'BRL',
  paymentAccepted: 'Cash, Pix, Credit Card',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '107',
    bestRating: '5',
    worstRating: '1',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jaboatão dos Guararapes',
    addressRegion: 'PE',
    addressCountry: 'BR',
  },
  areaServed: [
    { '@type': 'City', name: 'Jaboatão dos Guararapes' },
    { '@type': 'City', name: 'Recife' },
    { '@type': 'City', name: 'Cabo de Santo Agostinho' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:30',
      closes: '17:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '16:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:00',
      closes: '12:00',
    },
  ],
  sameAs: [
    'https://instagram.com/Jc_montagens_montadordemoveis',
    'https://maps.app.goo.gl/9GA6D7NC6jN2D9FC8',
  ],
}
