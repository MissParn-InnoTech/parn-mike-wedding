import { NextResponse } from 'next/server'
import { COOKIE, MAX_AGE, checkPassword, isConfigured, makeSession } from '@/lib/coupleAuth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!isConfigured()) {
    return NextResponse.json({ ok: false, error: 'not-configured' }, { status: 503 })
  }
  let password = ''
  try {
    const body = await req.json()
    password = String(body?.password || '').slice(0, 200)
  } catch {}
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 1200)) // slow down guessing
    return NextResponse.json({ ok: false, error: 'wrong-password' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, makeSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/couple',
    maxAge: MAX_AGE,
  })
  return res
}
