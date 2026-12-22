// Impede que fotos muito pesadas ou com extensão errada entrem no site.
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const LIMITE_KB = 400
const assinaturas = {
  '.jpg': (b) => b[0] === 0xff && b[1] === 0xd8,
  '.jpeg': (b) => b[0] === 0xff && b[1] === 0xd8,
  '.png': (b) => b.subarray(1, 4).toString() === 'PNG',
  '.webp': (b) => b.subarray(8, 12).toString() === 'WEBP',
}

const problemas = []
for (const item of await readdir('public', { recursive: true, withFileTypes: true })) {
  const confere = assinaturas[path.extname(item.name).toLowerCase()]
  if (!item.isFile() || !confere) continue

  const arquivo = path.join(item.parentPath, item.name)
  const conteudo = await readFile(arquivo)
  const kb = Math.round(conteudo.length / 1024)
  if (kb > LIMITE_KB) problemas.push(`${arquivo}: ${kb} KB (limite de ${LIMITE_KB} KB)`)
  if (!confere(conteudo)) problemas.push(`${arquivo}: o conteúdo não corresponde à extensão`)
}

if (problemas.length > 0) {
  console.error(problemas.join('\n'))
  process.exit(1)
}
console.log('Imagens dentro do limite.')
