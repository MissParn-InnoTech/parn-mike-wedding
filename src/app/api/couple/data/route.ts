import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { COOKIE, isConfigured, validSession } from '@/lib/coupleAuth'
import { SHEET_SCRIPT_URL } from '@/lib/sheet'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const noStore = { 'Cache-Control': 'no-store' }

export async function GET() {
  if (!isConfigured()) {
    return NextResponse.json({ ok: false, error: 'not-configured' }, { status: 503, headers: noStore })
  }
  if (!validSession(cookies().get(COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: 'login' }, { status: 401, headers: noStore })
  }
  try {
    const url = `${SHEET_SCRIPT_URL}?action=couple&token=${encodeURIComponent(process.env.COUPLE_SHEET_TOKEN || '')}`
    const r = await fetch(url, { cache: 'no-store', redirect: 'follow' })
    const d = await r.json()
    if (!d?.ok || !Array.isArray(d.rsvp)) {
      const error = d?.error === 'unauthorized' ? 'token-mismatch' : 'script-old'
      return NextResponse.json({ ok: false, error }, { status: 502, headers: noStore })
    }
    return NextResponse.json({ ok: true, rsvp: d.rsvp, at: new Date().toISOString() }, { headers: noStore })
  } catch {
    return NextResponse.json({ ok: false, error: 'sheet-unreachable' }, { status: 502, headers: noStore })
  }
}
