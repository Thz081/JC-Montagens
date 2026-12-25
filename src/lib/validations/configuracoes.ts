import { z } from 'zod'
import { fotoOpcional, textoOpcional } from './campos'

/** Só estas chaves podem ser gravadas pelo painel. */
export const configuracoesSchema = z
  .strictObject({
    montador_josinaldo_foto_url: fotoOpcional,
    montador_thiago_foto_url: fotoOpcional,
    sobre_foto_equipe_url: fotoOpcional,
    sobre_titulo: textoOpcional(200),
    sobre_texto: textoOpcional(5000),
    sobre_missao: textoOpcional(2000),
    sobre_visao: textoOpcional(2000),
    sobre_valores: textoOpcional(2000),
    sobre_anos_experiencia: textoOpcional(10),
    sobre_clientes_atendidos: textoOpcional(10),
  })
  .partial()
