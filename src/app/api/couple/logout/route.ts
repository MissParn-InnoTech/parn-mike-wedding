import { NextResponse } from 'next/server'
import { COOKIE } from '@/lib/coupleAuth'

export const dynamic = 'force-dynamic'

export async function POST() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { httpOnly: true, path: '/api/couple', maxAge: 0 })
  return res
}
