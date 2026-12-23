'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { EMPRESA, getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/constants'

export default function HeroSectionAnimated() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-[85svh] py-20 flex items-center justify-center overflow-hidden bg-preto">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }} />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo */}
        <motion.div
          className="flex justify-center mb-6"
          variants={itemVariants}
        >
          <Image
            src="/logo/logojc.jpg"
            alt="JC Montagem"
            width={80}
            height={80}
            className="w-20 h-20 object-contain drop-shadow-lg"
            priority
          />
        </motion.div>

        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-amarelo/20 border border-amarelo/40 text-amarelo px-4 py-2 rounded-full text-sm font-medium mb-6"
          variants={itemVariants}
        >
          <span>⭐ 5,0</span>
          <span className="text-white/60">—</span>
          <span>{EMPRESA.avaliacoesGoogle} avaliações no Google</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight text-balance"
          variants={itemVariants}
        >
          Seu móvel pronto,{' '}
          <span className="text-amarelo">do jeito certo.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Montagem, desmontagem e conserto de móveis com profissionais experientes e certificados.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <a
            href="/agendamento"
            className="btn-primary text-lg py-4 px-8 justify-center"
          >
            Agendar Agora
          </a>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.padrao)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-preto text-lg py-4 px-8 justify-center"
          >
            Falar no WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
