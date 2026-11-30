// Server-only helpers for the private /couple page.
// The password and the Apps Script token live in Vercel environment variables
// (COUPLE_PASSWORD, COUPLE_SHEET_TOKEN), never in code that is sent to the browser.
import { createHmac, timingSafeEqual } from 'crypto'

export const COOKIE = 'pm_couple'
export const MAX_AGE = 60 * 60 * 24 * 30 // 30 days

function secret() {
  const pw = process.env.COUPLE_PASSWORD || ''
  const tok = process.env.COUPLE_SHEET_TOKEN || ''
  return pw.length >= 6 && tok.length >= 16 ? pw + '|' + tok : ''
}

export function isConfigured() {
  return secret() !== ''
}

function same(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export function checkPassword(input: string) {
  const pw = process.env.COUPLE_PASSWORD || ''
  return isConfigured() && same(input, pw)
}

// Cookie = expiry + HMAC(expiry). Changing the password in Vercel logs everyone out.
export function makeSession() {
  const exp = String(Date.now() + MAX_AGE * 1000)
  const sig = createHmac('sha256', secret()).update('couple:' + exp).digest('hex')
  return exp + '.' + sig
}

export function validSession(value: string | undefined) {
  if (!value || !isConfigured()) return false
  const [exp, sig] = value.split('.')
  if (!exp || !sig || Number(exp) < Date.now()) return false
  const want = createHmac('sha256', secret()).update('couple:' + exp).digest('hex')
  return same(sig, want)
}
