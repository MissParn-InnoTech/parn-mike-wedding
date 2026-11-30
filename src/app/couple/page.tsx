'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

// Private page for the bride & groom: RSVP list from the Google Sheet.
// Password is checked on the server (/api/couple/*); nothing secret is in this file.

type Row = { time: string; name: string; phone: string; status: string; size: number }
type Entry = Row & { dupes: number }
type Filter = 'all' | 'yes' | 'no'

const ERRORS: Record<string, string> = {
  'not-configured': 'ยังไม่ได้ตั้งรหัสผ่านใน Vercel (COUPLE_PASSWORD และ COUPLE_SHEET_TOKEN)',
  'token-mismatch': 'รหัสเชื่อมชีต (COUPLE_TOKEN ใน Apps Script) ไม่ตรงกับใน Vercel',
  'script-old': 'Apps Script ยังเป็นเวอร์ชันเก่า กรุณา Deploy เวอร์ชัน 9',
  'sheet-unreachable': 'ติดต่อ Google Sheet ไม่ได้ ลองกดรีเฟรชอีกครั้งนะคะ',
}

const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase()
const isYes = (s: string) => s === 'มา' || s === 'confirmed'

function fmtTime(iso: string) {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Bangkok' })
}

export default function CouplePage() {
  const [state, setState] = useState<'loading' | 'login' | 'ready' | 'error'>('loading')
  const [rows, setRows] = useState<Row[]>([])
  const [error, setError] = useState('')
  const [at, setAt] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [loginMsg, setLoginMsg] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [showDupes, setShowDupes] = useState(false)

  const load = useCallback(async () => {
    setBusy(true)
    try {
      const r = await fetch('/api/couple/data', { cache: 'no-store' })
      const d = await r.json()
      if (r.status === 401) { setState('login'); return }
      if (!d.ok) { setError(ERRORS[d.error] || 'เกิดข้อผิดพลาด'); setState(d.error === 'not-configured' ? 'login' : 'error'); return }
      setRows(d.rsvp); setAt(d.at); setError(''); setState('ready')
    } catch {
      setError(ERRORS['sheet-unreachable']); setState('error')
    } finally {
      setBusy(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password || busy) return
    setBusy(true); setLoginMsg('')
    try {
      const r = await fetch('/api/couple/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
      const d = await r.json()
      if (d.ok) { setPassword(''); await load(); return }
      setLoginMsg(d.error === 'not-configured' ? ERRORS['not-configured'] : 'รหัสผ่านไม่ถูกต้องค่ะ')
    } catch {
      setLoginMsg('เชื่อมต่อไม่ได้ ลองใหม่อีกครั้งนะคะ')
    } finally {
      setBusy(false)
    }
  }

  const logout = async () => {
    await fetch('/api/couple/logout', { method: 'POST' }).catch(() => {})
    setRows([]); setState('login')
  }

  // Latest answer per name counts; older answers from the same person are "dupes".
  const entries: Entry[] = useMemo(() => {
    const sorted = [...rows].sort((a, b) => (b.time > a.time ? 1 : -1))
    const seen = new Map<string, Entry>()
    const out: Entry[] = []
    for (const r of sorted) {
      const k = norm(r.name)
      const first = seen.get(k)
      if (first) { first.dupes++; if (showDupes) out.push({ ...r, dupes: -1 }) ; continue }
      const e = { ...r, dupes: 0 }
      seen.set(k, e); out.push(e)
    }
    return out
  }, [rows, showDupes])

  const latest = entries.filter((e) => e.dupes >= 0)
  const yes = latest.filter((e) => isYes(e.status))
  const no = latest.filter((e) => !isYes(e.status))
  const guests = yes.reduce((s, e) => s + (e.size || 1), 0)
  const dupeCount = latest.reduce((s, e) => s + e.dupes, 0)

  const shown = entries.filter((e) => {
    if (filter === 'yes' && !isYes(e.status)) return false
    if (filter === 'no' && isYes(e.status)) return false
    const s = norm(q)
    return !s || norm(e.name).includes(s) || e.phone.replace(/\D/g, '').includes(s.replace(/\D/g, '') || '§')
  })

  const exportCsv = () => {
    const head = ['เวลา', 'ชื่อ-นามสกุล', 'เบอร์โทร', 'สถานะ', 'จำนวนคน']
    const lines = [head, ...latest.map((e) => [fmtTime(e.time), e.name, e.phone, e.status, String(e.size)])]
      .map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
    const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = 'RSVP-Parn-Mike.csv'; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  if (state === 'loading') {
    return <div className="min-h-screen bg-[#F5EBD2] flex items-center justify-center font-serif text-[#789568]">กำลังโหลด…</div>
  }

  if (state === 'login') {
    return (
      <div className="min-h-screen bg-[#F5EBD2] flex items-center justify-center px-4">
        <form onSubmit={login} className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-[#789568]/10 p-8 text-center">
          <img src="/images/couple-chibi.webp" alt="" aria-hidden="true" className="w-28 h-auto mx-auto mb-4" />
          <p className="text-[10px] tracking-[0.25em] text-[#C9A45C] font-semibold">FOR PARN &amp; MIKE ONLY</p>
          <h1 className="font-serif text-2xl font-bold text-[#536B3E] mt-1 mb-1">สำหรับคู่บ่าวสาว</h1>
          <p className="text-sm text-[#789568] mb-6">ใส่รหัสผ่านเพื่อดูรายชื่อแขกที่ตอบรับ</p>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="รหัสผ่าน"
            className="w-full px-4 py-3 border-2 border-[#C9A45C] rounded-xl focus:outline-none focus:border-[#789568] text-center"
          />
          {(loginMsg || error) && <p className="text-sm text-[#c0566f] mt-3">{loginMsg || error}</p>}
          <button disabled={busy} className="mt-5 w-full py-3 rounded-full bg-[#536B3E] hover:bg-[#3a4d2e] disabled:opacity-60 text-white font-semibold transition">
            {busy ? 'กำลังตรวจสอบ…' : 'เข้าสู่ระบบ'}
          </button>
          <Link href="/" className="block mt-5 text-xs text-[#789568] underline">← กลับหน้าแรก</Link>
        </form>
      </div>
    )
  }

  const tabs: [Filter, string, number][] = [['all', 'ทั้งหมด', latest.length], ['yes', 'มา', yes.length], ['no', 'ไม่มา', no.length]]

  return (
    <div className="min-h-screen bg-[#F5EBD2]">
      <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-[#789568]/10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-serif font-bold text-lg text-[#789568]">PARN &amp; MIKE <span className="text-xs font-normal text-[#C9A45C] ml-1">· for us</span></span>
          <div className="flex items-center gap-2">
            <button onClick={load} disabled={busy} className="text-xs px-3 py-1.5 rounded-full border border-[#789568]/40 text-[#536B3E] disabled:opacity-50">{busy ? 'กำลังโหลด…' : '↻ รีเฟรช'}</button>
            <button onClick={logout} className="text-xs px-3 py-1.5 rounded-full text-[#789568] underline">ออกจากระบบ</button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#536B3E]">รายชื่อแขกตอบรับ (RSVP)</h1>
        <p className="text-xs text-[#789568] mt-1">อัปเดตล่าสุด {at ? fmtTime(at) : '-'} · ข้อมูลจากแท็บ “RSVP จากเว็บ”</p>

        {state === 'error' && <p className="mt-4 text-sm bg-[#c0566f]/10 text-[#a2465c] rounded-xl px-4 py-3">{error}</p>}

        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            ['แขกที่จะมา', guests, 'คน (รวมผู้ติดตาม)'],
            ['ตอบรับว่ามา', yes.length, 'รายชื่อ'],
            ['ไม่สะดวกมา', no.length, 'รายชื่อ'],
            ['ตอบทั้งหมด', latest.length, dupeCount ? `รายชื่อ · ตอบซ้ำ ${dupeCount}` : 'รายชื่อ'],
          ].map(([label, n, unit], i) => (
            <div key={String(label)} className={`rounded-2xl p-4 border ${i === 0 ? 'bg-[#536B3E] text-white border-transparent' : 'bg-white border-[#789568]/10'}`}>
              <p className={`text-xs ${i === 0 ? 'text-[#F5EBD2]' : 'text-[#789568]'}`}>{label}</p>
              <p className={`font-serif text-3xl font-bold mt-1 ${i === 0 ? 'text-white' : 'text-[#536B3E]'}`}>{n}</p>
              <p className={`text-[11px] ${i === 0 ? 'text-[#F5EBD2]/80' : 'text-[#789568]'}`}>{unit}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 bg-white rounded-3xl border border-[#789568]/10 shadow-sm p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ค้นหาชื่อหรือเบอร์โทร"
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#C9A45C]/60 focus:outline-none focus:border-[#789568] text-sm"
            />
            <div className="flex gap-1.5">
              {tabs.map(([k, label, n]) => (
                <button key={k} onClick={() => setFilter(k)} className={`text-xs px-3 py-2 rounded-full border transition ${filter === k ? 'bg-[#536B3E] text-white border-[#536B3E]' : 'border-[#789568]/30 text-[#536B3E]'}`}>
                  {label} {n}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs text-[#789568]">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={showDupes} onChange={(e) => setShowDupes(e.target.checked)} />
              แสดงคำตอบเก่าของคนที่ตอบซ้ำ
            </label>
            <button onClick={exportCsv} className="underline">ดาวน์โหลด CSV</button>
          </div>

          {shown.length === 0 ? (
            <p className="text-center text-sm text-[#789568] py-10">{rows.length ? 'ไม่พบรายชื่อที่ค้นหา' : 'ยังไม่มีใครตอบรับ'}</p>
          ) : (
            <>
              {/* Mobile: cards */}
              <ul className="sm:hidden mt-4 divide-y divide-[#789568]/10">
                {shown.map((e, i) => (
                  <li key={e.time + i} className={`py-3 ${e.dupes < 0 ? 'opacity-50' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[#536B3E]">{e.name}</p>
                        <p className="text-xs text-[#789568] mt-0.5">
                          {e.phone ? <a href={`tel:${e.phone.replace(/[^0-9+]/g, '')}`} className="underline">{e.phone}</a> : 'ไม่ได้ใส่เบอร์'} · {fmtTime(e.time)}
                        </p>
                        {e.dupes > 0 && <p className="text-[11px] text-[#C9A45C] mt-0.5">ตอบซ้ำ {e.dupes} ครั้ง (นับคำตอบล่าสุด)</p>}
                        {e.dupes < 0 && <p className="text-[11px] text-[#789568] mt-0.5">คำตอบเก่า</p>}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className={`inline-block text-xs px-2.5 py-1 rounded-full ${isYes(e.status) ? 'bg-[#789568]/15 text-[#536B3E]' : 'bg-[#c0566f]/10 text-[#a2465c]'}`}>{e.status}</span>
                        {isYes(e.status) && <p className="text-xs text-[#536B3E] mt-1">{e.size || 1} คน</p>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              {/* Desktop: table */}
              <table className="hidden sm:table w-full mt-4 text-sm">
                <thead>
                  <tr className="text-left text-xs text-[#789568] border-b border-[#789568]/15">
                    <th className="py-2 pr-3 font-medium">ชื่อ-นามสกุล</th>
                    <th className="py-2 pr-3 font-medium">สถานะ</th>
                    <th className="py-2 pr-3 font-medium text-right">จำนวน</th>
                    <th className="py-2 pr-3 font-medium">เบอร์โทร</th>
                    <th className="py-2 font-medium">เวลาที่ตอบ</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((e, i) => (
                    <tr key={e.time + i} className={`border-b border-[#789568]/10 ${e.dupes < 0 ? 'opacity-50' : ''}`}>
                      <td className="py-2.5 pr-3 text-[#536B3E] font-medium">
                        {e.name}
                        {e.dupes > 0 && <span className="ml-2 text-[11px] text-[#C9A45C]">ตอบซ้ำ {e.dupes}</span>}
                        {e.dupes < 0 && <span className="ml-2 text-[11px] text-[#789568]">คำตอบเก่า</span>}
                      </td>
                      <td className="py-2.5 pr-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full ${isYes(e.status) ? 'bg-[#789568]/15 text-[#536B3E]' : 'bg-[#c0566f]/10 text-[#a2465c]'}`}>{e.status}</span>
                      </td>
                      <td className="py-2.5 pr-3 text-right text-[#536B3E]">{isYes(e.status) ? e.size || 1 : '-'}</td>
                      <td className="py-2.5 pr-3 text-[#789568]">{e.phone ? <a href={`tel:${e.phone.replace(/[^0-9+]/g, '')}`} className="underline">{e.phone}</a> : '-'}</td>
                      <td className="py-2.5 text-[#789568]">{fmtTime(e.time)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </section>
      </main>
    </div>
  )
}
