import { createUploadthing, type FileRouter } from 'uploadthing/next'
import { UploadThingError } from 'uploadthing/server'
import { auth } from '@/lib/auth'

const f = createUploadthing()

async function exigirSessao() {
  const session = await auth()
  if (!session?.user) throw new UploadThingError('Não autorizado')
  return {}
}

export const ourFileRouter = {
  portfolioImage: f({ image: { maxFileSize: '4MB', maxFileCount: 20 } })
    .middleware(exigirSessao)
    .onUploadComplete(async ({ file }) => {
      return { url: file.url }
    }),

  movelImage: f({ image: { maxFileSize: '2MB', maxFileCount: 1 } })
    .middleware(exigirSessao)
    .onUploadComplete(async ({ file }) => ({ url: file.url })),

  equipeFoto: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(exigirSessao)
    .onUploadComplete(async ({ file }) => ({ url: file.url })),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
