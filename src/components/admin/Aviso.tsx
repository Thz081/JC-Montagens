/** Erro de uma ação do painel. O leitor de tela avisa assim que ele aparece. */
export default function Aviso({ texto }: { texto: string }) {
  if (!texto) return null
  return (
    <p role="alert" className="mb-6 bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
      {texto}
    </p>
  )
}
