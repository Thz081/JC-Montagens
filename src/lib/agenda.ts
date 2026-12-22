/** Converte HH:MM ou HH:MM:SS em minutos desde a meia-noite. */
export function horaParaMinutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

/** Converte minutos desde a meia-noite em HH:MM. */
export function minutosParaHora(minutos: number): string {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/** Lista os horários de início possíveis entre a abertura e o fechamento. */
export function gerarHorarios(abertura: string, fechamento: string, intervaloMin = 60): string[] {
  const horarios: string[] = []
  const fim = horaParaMinutos(fechamento)
  for (let t = horaParaMinutos(abertura); t < fim; t += intervaloMin) {
    horarios.push(minutosParaHora(t))
  }
  return horarios
}
