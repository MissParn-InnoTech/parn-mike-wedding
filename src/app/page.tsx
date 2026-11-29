'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import VisitorCounter from '@/components/VisitorCounter'
import FbPageLink from '@/components/FbPageLink'
import PeekCat from '@/components/PeekCat'

const GALLERY_PHOTOS = [
  'https://i.postimg.cc/LsG5B2rF/853627697-29575805742005040-2034688767196755346-n.jpg',
  'https://i.postimg.cc/Hs5cSyPC/6A1A2566.jpg',
  'https://i.postimg.cc/fRZp0Twt/PM-Wedding-Card.png',
  'https://i.postimg.cc/Hs5cSyPG/IMG-1157.jpg',
  'https://i.postimg.cc/Hs5cSyvS/IMG-1158.jpg',
  'https://i.postimg.cc/pVfrzNC3/Unknown-31.png',
  'https://i.postimg.cc/pX8h0Fc4/IMG-1624.jpg',
  'https://i.postimg.cc/dVY7gVz0/IMG-3285.jpg',
  'https://i.postimg.cc/y6MKMJgY/ch-xng-thangkar-cha-range-n-Wedding-(7).png',
  'https://i.postimg.cc/6pX7FpDv/IMG-3905.jpg',
  'https://i.postimg.cc/j2cR9bk5/Unknown-14.png',
  'https://i.postimg.cc/pLH93Lg9/IMG-9434.jpg',
  'https://i.postimg.cc/7YPHz5fq/Unknown-15.png',
  'https://i.postimg.cc/YCtcvzMZ/Unknown-5.png',
]

const WEDDING_TIME = new Date('2026-12-06T07:09:00+07:00').getTime()

function Countdown() {
  const [left, setLeft] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setLeft(WEDDING_TIME - Date.now())
    update()
    const timer = setInterval(update, 60000)
    return () => clearInterval(timer)
  }, [])
  if (left === null || left <= 0) return null
  const parts = [
    { value: Math.floor(left / 86400000), label: 'Days / วัน' },
    { value: Math.floor(left / 3600000) % 24, label: 'Hours / ชั่วโมง' },
    { value: Math.floor(left / 60000) % 60, label: 'Minutes / นาที' },
  ]
  return (
    <div className="flex justify-center gap-3 sm:gap-5">
      {parts.map((part) => (
        <div key={part.label} className="w-24 sm:w-28 rounded-2xl bg-white/90 shadow-lg py-3">
          <div className="font-serif text-3xl font-bold text-[#536B3E]">{part.value}</div>
          <div className="font-serif text-[11px] text-[#789568] mt-1">{part.label}</div>
        </div>
      ))}
    </div>
  )
}

function PhotoGallery() {
  const stripRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const state = useRef({ held: false, hover: false, open: false, resumeAt: 0 })

  const n = GALLERY_PHOTOS.length
  // repeat the photos so the strip is always long enough, then double it for a seamless loop
  const base = Array.from({ length: n * Math.ceil(10 / n) }, (_, i) => i % n)
  const tiles = [...base, ...base]

  useEffect(() => {
    state.current.open = current !== null
    if (current === null) state.current.resumeAt = performance.now() + 300
  }, [current])

  useEffect(() => {
    const strip = stripRef.current
    const track = trackRef.current
    if (!strip || !track) return
    const s = state.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hold = () => { s.held = true }
    const release = () => { s.held = false; s.resumeAt = performance.now() + 1200 }
    const enter = () => { s.hover = true }
    const leave = () => { s.hover = false; s.resumeAt = performance.now() + 300 }
    const wheel = () => { s.resumeAt = performance.now() + 1200 }
    strip.addEventListener('touchstart', hold, { passive: true })
    strip.addEventListener('touchend', release)
    strip.addEventListener('touchcancel', release)
    strip.addEventListener('mouseenter', enter)
    strip.addEventListener('mouseleave', leave)
    strip.addEventListener('wheel', wheel, { passive: true })

    let pos = 0
    let last = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100)
      last = now
      const half = track.scrollWidth / 2
      const paused = s.held || s.hover || s.open || now < s.resumeAt || still
      if (paused) pos = strip.scrollLeft
      else pos += (half / 45) * dt / 1000
      if (pos >= half) pos -= half
      if (!paused || strip.scrollLeft >= half) strip.scrollLeft = pos
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      strip.removeEventListener('touchstart', hold)
      strip.removeEventListener('touchend', release)
      strip.removeEventListener('touchcancel', release)
      strip.removeEventListener('mouseenter', enter)
      strip.removeEventListener('mouseleave', leave)
      strip.removeEventListener('wheel', wheel)
    }
  }, [])

  useEffect(() => {
    if (current === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCurrent(null)
      if (e.key === 'ArrowLeft') setCurrent((c) => (c === null ? c : (c - 1 + n) % n))
      if (e.key === 'ArrowRight') setCurrent((c) => (c === null ? c : (c + 1) % n))
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [current, n])

  const fade = 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)'

  return (
    <section className="pt-16">
      <style>{'.pm-strip::-webkit-scrollbar{display:none}'}</style>
      <h2 className="text-center font-serif text-3xl font-bold text-[#536B3E] mb-2 px-4">Our Gallery / ภาพความทรงจำ</h2>
      <p className="text-center font-serif text-sm text-[#789568] mb-8 px-4">Pre-Wedding Moments · เรื่องราวของเราสองคน</p>
      <div
        ref={stripRef}
        className="pm-strip overflow-x-auto overflow-y-hidden py-4"
        style={{ scrollbarWidth: 'none', WebkitMaskImage: fade, maskImage: fade }}
      >
        <div ref={trackRef} className="flex gap-5 w-max pr-5">
          {tiles.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(p)}
              aria-label={'ขยายรูปที่ ' + (p + 1)}
              className="flex-none w-[170px] h-[230px] sm:w-[240px] sm:h-[320px] rounded-3xl overflow-hidden border-4 border-white shadow-xl cursor-zoom-in transition-transform duration-300 hover:scale-105 bg-[#789568]/20"
            >
              <img src={GALLERY_PHOTOS[p]} alt={'Gallery photo ' + (p + 1)} loading="lazy" draggable={false} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {current !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="รูปขยาย"
          onClick={() => setCurrent(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3c4b2d]/60 p-4"
        >
          <img
            src={GALLERY_PHOTOS[current]}
            alt={'Gallery photo ' + (current + 1)}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[82vw] sm:max-w-[420px] max-h-[76vh] w-auto h-auto rounded-3xl border-4 border-white shadow-2xl object-contain bg-white"
          />
          <button type="button" aria-label="ปิด" onClick={() => setCurrent(null)} className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-[#536B3E] text-2xl leading-none shadow-lg">×</button>
          {n > 1 && (
            <>
              <button type="button" aria-label="รูปก่อนหน้า" onClick={(e) => { e.stopPropagation(); setCurrent((current - 1 + n) % n) }} className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#536B3E] text-2xl leading-none shadow-lg">‹</button>
              <button type="button" aria-label="รูปถัดไป" onClick={(e) => { e.stopPropagation(); setCurrent((current + 1) % n) }} className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#536B3E] text-2xl leading-none shadow-lg">›</button>
            </>
          )}
        </div>
      )}
    </section>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5EBD2]">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-[#789568]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <span className="font-serif font-bold text-base sm:text-lg text-[#789568] whitespace-nowrap">PARN & MIKE</span>
            <div className="space-x-3 sm:space-x-6 whitespace-nowrap">
              <Link href="/gallery" className="text-xs sm:text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">Photos</Link>
              <Link href="/rsvp" className="text-xs sm:text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">RSVP</Link>
              <Link href="/information" className="text-xs sm:text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">Information</Link>
              <Link href="/schedule" className="text-xs sm:text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">Schedule</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-[#F5EBD2] via-[#EFDCC4] to-[#789568] py-16 sm:py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-8">
          {/* Couple Illustration */}
          <div className="flex justify-center">
            <div className="w-56 h-56 rounded-full shadow-2xl border-8 border-white overflow-hidden bg-white flex items-center justify-center">
              <img 
                src="https://i.postimg.cc/fRZp0Twt/PM-Wedding-Card.png" 
                alt="Couple" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Names Logo */}
          <div className="flex justify-center">
            <img 
              src="https://i.postimg.cc/XYLFVQcb/ch-xng-thangkar-cha-range-n-Wedding-(2).png" 
              alt="Names" 
              className="w-64 h-auto max-w-full"
            />
          </div>

          {/* Tagline */}
          <p className="text-[#789568] font-serif font-semibold tracking-[0.3em] text-sm">2 HEARTS · 1 JOURNEY</p>

          {/* Invitation */}
          <div>
            <h1 className="text-[#536B3E] font-serif text-3xl md:text-4xl font-bold">We&apos;re Getting Married</h1>
            <p className="text-[#536B3E] font-serif text-base mt-2">ขอเรียนเชิญร่วมเป็นเกียรติในงานมงคลสมรสของเรา</p>
          </div>

          {/* Date & Venue */}
          <div className="relative bg-white/90 backdrop-blur rounded-3xl px-6 py-6 shadow-lg max-w-md mx-auto !mt-16">
            <PeekCat cat={2} className="right-5" />
            <p className="text-[#536B3E] font-serif text-xl md:text-2xl font-bold">Sunday, 6 December 2026</p>
            <p className="text-[#789568] font-serif text-sm mt-1">วันอาทิตย์ที่ 6 ธันวาคม 2569 · ตั้งแต่เวลา 07.09 น.</p>
            <div className="w-12 h-px bg-[#C9A45C] mx-auto my-4"></div>
            <p className="text-[#536B3E] font-serif font-semibold">The School Auditorium</p>
            <p className="text-[#789568] font-serif text-sm mt-1">โรงเรียนกระทุ่มแบน &quot;วิเศษสมุทคุณ&quot;</p>
          </div>

          <Countdown />

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/rsvp" className="px-10 py-3 bg-white text-[#536B3E] font-serif font-bold rounded-full shadow-lg hover:bg-[#F5EBD2] transition-all">
              RSVP / ตอบรับเข้าร่วมงาน
            </Link>
            <a href="https://maps.app.goo.gl/rggfEtMGCi5gQyty5" target="_blank" rel="noopener noreferrer" className="px-10 py-3 border-2 border-white text-white font-serif font-bold rounded-full hover:bg-white/15 transition-all">
              Map / แผนที่
            </a>
          </div>
        </div>
      </div>
      {/* Photo Gallery */}
      <PhotoGallery />

      {/* Wedding Card */}
      <section className="max-w-4xl mx-auto px-4 pt-16">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#789568]/10">
          <div className="bg-gradient-to-r from-[#789568] to-[#536B3E] px-8 py-8 text-center text-white">
            <h2 className="font-serif text-2xl font-bold mb-2 text-white">Wedding Card / การ์ดเชิญ</h2>
            <p className="font-serif text-sm text-white opacity-90">เปิดชมการ์ดเชิญงานแต่งของเรา</p>
          </div>

          <div className="p-4 sm:p-8">
            <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#789568]/20" style={{ paddingTop: '75%' }}>
              <iframe
                src="https://simplebooklet.com/pmweddingcard"
                title="PM Wedding Card"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                allow="clipboard-write"
              ></iframe>
            </div>

            <div className="text-center mt-6">
              <a href="https://simplebooklet.com/pmweddingcard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#789568] to-[#536B3E] text-white font-serif font-medium rounded-lg hover:from-[#536B3E] hover:to-[#3a4d2e] transition-all">
                ดูแบบเต็มจอ / Open Full Screen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* RSVP Card */}
          <Link href="/rsvp" className="group">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="relative h-32 sm:h-48 bg-gradient-to-b from-[#789568]/20 to-[#F5EBD2] flex items-center justify-center">
                <img src="https://i.postimg.cc/nLvSTyT6/khxng-char-wy-(2).png" alt="RSVP" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
              </div>
              <div className="p-4 sm:p-6 text-center">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#536B3E] mb-2">RSVP</h3>
                <p className="text-[#789568] font-serif text-sm">Confirm Your Attendance</p>
                <p className="text-[#789568] font-serif text-sm">ตอบรับเข้าร่วมงาน</p>
              </div>
            </div>
          </Link>

          {/* Gallery Card */}
          <Link href="/gallery" className="group">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="relative h-32 sm:h-48 bg-gradient-to-b from-[#789568]/20 to-[#F5EBD2] flex items-center justify-center">
                <img src="https://i.postimg.cc/fbxq5GBQ/khxng-char-wy-(3).png" alt="Gallery" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
              </div>
              <div className="p-4 sm:p-6 text-center">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#536B3E] mb-2">Photos</h3>
                <p className="text-[#789568] font-serif text-sm">Our Memories</p>
                <p className="text-[#789568] font-serif text-sm">อัลบั้มภาพในงาน</p>
              </div>
            </div>
          </Link>

          {/* Information Card */}
          <Link href="/information" className="group">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="relative h-32 sm:h-48 bg-gradient-to-b from-[#789568]/20 to-[#F5EBD2] flex items-center justify-center">
                <img src="https://i.postimg.cc/MGy3tCdw/khxng-char-wy-(4).png" alt="Information" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
              </div>
              <div className="p-4 sm:p-6 text-center">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#536B3E] mb-2">Information</h3>
                <p className="text-[#789568] font-serif text-sm">Wedding Details</p>
                <p className="text-[#789568] font-serif text-sm">รายละเอียดงาน</p>
              </div>
            </div>
          </Link>

          {/* Online Gift Card */}
          <Link href="/wishes" className="group">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="relative h-32 sm:h-48 bg-gradient-to-b from-[#789568]/20 to-[#F5EBD2] flex items-center justify-center">
                <img src="https://i.postimg.cc/FKDRJsfP/PM-Wedding-Card-3.png" alt="Wishes & Gift" className="w-20 h-20 sm:w-28 sm:h-28 object-contain" />
              </div>
              <div className="p-4 sm:p-6 text-center">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#536B3E] mb-2">Wishes & Gift</h3>
                <p className="text-[#789568] font-serif text-sm">Send Your Wishes Online</p>
                <p className="text-[#789568] font-serif text-sm">ส่งคำอวยพรและร่วมแสดงความยินดี</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Wedding Timeline */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-center font-serif text-3xl font-bold text-[#536B3E] mb-12">
          Our Wedding Day Timeline / กำหนดการ
        </h2>
        <p className="text-center font-serif text-sm text-[#789568] -mt-8 mb-10">Sunday, 6 December 2026 · วันอาทิตย์ที่ 6 ธันวาคม 2569</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Ceremony */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#789568]/10 hover:shadow-xl transition-all">
            <div className="flex items-center md:flex-col md:text-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-[#789568]/5 flex items-center justify-center flex-shrink-0">
                <img src="https://i.postimg.cc/SR0W5RsZ/khxng-char-wy-(5).png" alt="Ceremony" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#536B3E]">Ceremony / พิธีสงฆ์</h3>
                <p className="text-[#789568] font-serif text-sm">07:09 AM</p>
              </div>
            </div>
            <p className="text-[#536B3E] font-serif text-sm text-center">Buddhist Blessing & Welcome</p>
          </div>

          {/* Reception */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#789568]/10 hover:shadow-xl transition-all">
            <div className="flex items-center md:flex-col md:text-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-[#789568]/5 flex items-center justify-center flex-shrink-0">
                <img src="https://i.postimg.cc/yxqF5xdr/khxng-char-wy-(6).png" alt="Reception" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#536B3E]">Khan Maak / แห่ขันหมาก</h3>
                <p className="text-[#789568] font-serif text-sm">08:39 AM</p>
              </div>
            </div>
            <p className="text-[#536B3E] font-serif text-sm text-center">Traditional Thai Wedding Procession</p>
          </div>

          {/* Celebration */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#789568]/10 hover:shadow-xl transition-all">
            <div className="flex items-center md:flex-col md:text-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-[#789568]/5 flex items-center justify-center flex-shrink-0">
                <img src="https://i.postimg.cc/MHky4HHw/khxng-char-wy-(7).png" alt="Celebration" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#536B3E]">Celebration / หลั่งน้ำสังข์และงานเลี้ยง</h3>
                <p className="text-[#789568] font-serif text-sm">09:09 AM - 11:00 AM</p>
              </div>
            </div>
            <p className="text-[#536B3E] font-serif text-sm text-center">Water Blessing & Lunch Reception</p>
          </div>
        </div>
      </section>

      {/* Guest Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Schedule */}
          <Link href="/schedule">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="h-32 bg-gradient-to-r from-[#789568] to-[#536B3E] flex items-center justify-center">
                <img src="https://i.postimg.cc/dDMX6rgf/khxng-char-wy-(16).png" alt="Schedule" className="w-20 h-20 object-contain" />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-serif text-2xl font-bold text-[#536B3E] mb-2">Schedule</h3>
                <p className="text-[#789568] font-serif">See the detailed timeline</p>
                <p className="text-[#789568] font-serif text-sm">ดูกำหนดการทั้งหมด</p>
              </div>
            </div>
          </Link>

          {/* Share Photos */}
          <Link href="/upload">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 border border-[#789568]/10">
              <div className="h-32 bg-gradient-to-r from-[#C9A45C] to-[#B8934A] flex items-center justify-center">
                <img src="https://i.postimg.cc/s1F8m7bk/khxng-char-wy-(17).png" alt="Share Photo" className="w-20 h-20 object-contain" />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-serif text-2xl font-bold text-[#536B3E] mb-2">Share Photos</h3>
                <p className="text-[#789568] font-serif">Upload your memories</p>
                <p className="text-[#789568] font-serif text-sm">ส่งภาพถ่ายในงานให้เรา</p>
              </div>
            </div>
          </Link>

          {/* Made with Love */}
          <Link href="/made-with-love" className="md:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-[1.02] border border-[#789568]/10 md:flex">
              <img src="/images/fb-cover.jpg" alt="Made with Love" className="w-full h-32 md:h-auto md:w-1/2 object-cover" />
              <div className="p-6 md:p-8 text-center md:text-left md:flex-1 md:flex md:flex-col md:justify-center">
                <p className="text-[10px] tracking-[0.25em] text-[#C9A45C] font-semibold mb-1">ALL HANDMADE</p>
                <h3 className="font-serif text-2xl font-bold text-[#536B3E] mb-2">Made with Love</h3>
                <p className="text-[#789568] font-serif">Behind the scenes of our day</p>
                <p className="text-[#789568] font-serif text-sm">ทุกชิ้นในงานนี้ เจ้าสาวทำเอง <br className="md:hidden" />ดูเบื้องหลังและโหวตชิ้นที่ชอบ</p>
                <span className="mt-4 self-center md:self-start inline-flex items-center gap-1 text-sm font-semibold text-[#536B3E] underline decoration-[#C9A45C] underline-offset-4">ดูผลงาน ♥ →</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Buttons */}
      <section className="max-w-2xl mx-auto px-4 py-12 text-center">
        <img src="/images/couple-chibi.webp" alt="Parn & Mike" loading="lazy" className="w-44 sm:w-52 h-auto mx-auto mb-6 drop-shadow-md" />
        <p className="font-serif text-[#536B3E] text-lg font-semibold mb-6">See you on our big day! <span className="block text-sm font-normal text-[#789568] mt-1">แล้วเจอกันในวันงานนะคะ 💚</span></p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/rsvp" className="px-12 py-4 bg-gradient-to-r from-[#789568] to-[#536B3E] text-white font-serif font-bold rounded-full hover:from-[#536B3E] hover:to-[#3a4d2e] shadow-lg transition-all">
            RSVP Now / ตอบรับเลย
          </Link>
          <Link href="/upload" className="px-12 py-4 bg-white border-2 border-[#789568] text-[#789568] font-serif font-bold rounded-full hover:bg-[#789568] hover:text-white shadow-lg transition-all">
            Share Photos / ส่งภาพถ่าย
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-[#536B3E] to-[#3a4d2e] text-white py-12 mt-16 border-t border-[#789568]/20">
        <PeekCat cat={3} className="right-4 sm:right-16" />
        <div className="max-w-6xl mx-auto px-4 text-center space-y-3">
          <p className="font-serif text-lg font-semibold text-[#B7A286]">PARN & MIKE</p>
          <p className="text-sm text-[#B7A286]">© 2026 Our Special Day. All our love.</p>
          <p className="text-xs text-[#B7A286]/80"><Link href="/made-with-love" className="hover:text-[#F5EBD2] underline decoration-dotted underline-offset-4">Created by Bride Parn</Link></p>
          <div className="pt-1"><FbPageLink /></div>
          <div className="pt-2"><VisitorCounter /></div>
        </div>
      </footer>
    </div>
  )
}
