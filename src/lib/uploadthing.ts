import { createUploadthing, type FileRouter } from 'uploadthing/next'

const f = createUploadthing()

export const ourFileRouter = {
  portfolioImage: f({ image: { maxFileSize: '4MB', maxFileCount: 20 } })
    .middleware(async ({ req }) => {
      // Verificar autenticação admin aqui (implementar depois)
      return {}
    })
    .onUploadComplete(async ({ file }) => {
      return { url: file.url }
    }),

  movelImage: f({ image: { maxFileSize: '2MB', maxFileCount: 1 } })
    .middleware(async () => ({ }))
    .onUploadComplete(async ({ file }) => ({ url: file.url })),

  equipeFoto: f({ image: { maxFileSize: '4MB', maxFileCount: 1 } })
    .middleware(async () => ({ }))
    .onUploadComplete(async ({ file }) => ({ url: file.url })),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
