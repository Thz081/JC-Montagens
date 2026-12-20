import { NextRequest, NextResponse } from 'next/server'
import { signOut } from '@/lib/auth'

export async function POST(req: NextRequest) {
  await signOut()
  return NextResponse.redirect(new URL('/admin/login', req.url))
}
