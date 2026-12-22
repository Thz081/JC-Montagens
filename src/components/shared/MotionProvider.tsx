'use client'

import { MotionConfig } from 'framer-motion'

/** Faz as animações seguirem a preferência de movimento reduzido do aparelho. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
