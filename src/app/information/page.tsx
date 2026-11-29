'use client'

import Link from 'next/link'
import { Info, Clock, Lightbulb } from 'lucide-react'
import FbPageLink from '@/components/FbPageLink'
import PeekCat from '@/components/PeekCat'

export default function InformationPage() {
  return (
    <div className="min-h-screen bg-[#F5EBD2]">
      <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-[#789568]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-3">
              <span className="font-serif font-bold text-lg text-[#789568]">PARN & MIKE</span>
            </Link>
            <div className="space-x-6">
              <Link href="/photos" className="text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">Photos</Link>
              <Link href="/rsvp" className="text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">RSVP</Link>
              <Link href="/schedule" className="text-sm font-serif font-medium text-[#536B3E] hover:text-[#789568]">Schedule</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl font-bold text-[#536B3E] mb-3 flex items-center justify-center gap-3">
            <Info size={32} className="text-[#789568]" />
            Wedding Information
          </h1>
          <p className="text-[#789568] font-serif text-lg">รายละเอียดงาน</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#789568]/10 mb-8">
          <div className="bg-gradient-to-r from-[#789568] to-[#536B3E] px-8 py-8 text-center text-white">
            <h2 className="font-serif text-2xl font-bold mb-2">Venue / สถานที่</h2>
            <p className="font-serif text-sm opacity-90">สถานที่จัดงาน</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-gradient-to-br from-[#F5EBD2]/50 to-white rounded-2xl p-8 border-2 border-[#789568]/20">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                  <img src="https://i.postimg.cc/90tmGmn9/khxng-char-wy-(18).png" alt="Venue" className="w-16 h-16 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-bold text-[#536B3E] mb-2">2 HEARTS 1 JOURNEY</h3>
                  <p className="font-serif text-lg text-[#789568] mb-2">The School Auditorium</p>
                  <p className="font-serif text-sm text-[#789568] mb-4">โรงเรียนกระทุ่มแบน "วิเศษสมุทคุณ"</p>
                  <a href="https://maps.app.goo.gl/rggfEtMGCi5gQyty5" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#789568] to-[#536B3E] text-white font-serif font-medium rounded-lg hover:from-[#536B3E] hover:to-[#3a4d2e] transition-all">
                    <img src="https://i.postimg.cc/KjrGnGHB/khxng-char-wy-(19).png" alt="Location" className="w-5 h-5 object-contain" />
                    View on Google Maps / เปิดแผนที่
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#789568]/10 mb-8">
          <div className="bg-gradient-to-r from-[#789568] to-[#536B3E] px-8 py-8 text-center text-white">
            <h2 className="font-serif text-2xl font-bold mb-2">Schedule / กำหนดการ</h2>
            <p className="font-serif text-sm opacity-90">กำหนดการในวันงาน</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-gradient-to-br from-[#F5EBD2]/50 to-white rounded-2xl p-6 border-2 border-[#789568]/20">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                  <img src="https://i.postimg.cc/ZYC7MsY4/khxng-char-wy-(13).png" alt="Ceremony" className="w-12 h-12 object-contain" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block px-4 py-1 bg-[#789568]/10 text-[#789568] font-serif font-bold rounded-full text-sm">07:09 AM</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#536B3E]">Ceremony / พิธีสงฆ์</h3>
                  <p className="font-serif text-sm text-[#789568] mt-1">Buddhist Blessing & Guest Registration</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#F5EBD2]/50 to-white rounded-2xl p-6 border-2 border-[#789568]/20">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                  <img src="https://i.postimg.cc/yxqF5xdr/khxng-char-wy-(6).png" alt="Reception" className="w-12 h-12 object-contain" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block px-4 py-1 bg-[#789568]/10 text-[#789568] font-serif font-bold rounded-full text-sm">11:00 AM</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#536B3E]">Reception / ลงทะเบียนและงานเลี้ยงกลางวัน</h3>
                  <p className="font-serif text-sm text-[#789568] mt-1">Lunch Reception</p>
                </div>
              </div>
            </div>

            <div className="bg-[#789568]/10 border border-[#789568]/30 rounded-lg p-4">
              <p className="text-sm text-[#536B3E] font-serif flex items-center gap-2">
                <Clock size={16} className="text-[#789568]" />
                <strong>รบกวนมาถึงก่อนเวลาประมาณ 15–20 นาที</strong> เพื่อลงทะเบียนได้ไม่เร่งรีบ
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#789568]/10">
          <div className="bg-gradient-to-r from-[#789568] to-[#536B3E] px-8 py-8 text-center text-white">
            <h2 className="font-serif text-2xl font-bold mb-2">Contact / ติดต่อเรา</h2>
            <p className="font-serif text-sm opacity-90">สอบถามรายละเอียดเพิ่มเติม</p>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#536B3E] mb-4 flex items-center gap-2">
                <img src="https://i.postimg.cc/2yhXX3Qh/khxng-char-wy-(15).png" alt="Phone" className="w-6 h-6 object-contain" />
                Phone / เบอร์โทรศัพท์
              </h3>
              <div className="space-y-3">
                <a href="tel:0625563261" className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#F5EBD2]/50 to-white rounded-xl border border-[#789568]/20 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                    <img src="https://i.postimg.cc/DzJBm8S6/khxng-char-wy-(22).png" alt="Bride" className="w-10 h-10 object-contain" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-[#536B3E]">062-556-3261</p>
                    <p className="font-serif text-sm text-[#789568]">เจ้าสาว (ป่าน)</p>
                  </div>
                </a>

                <a href="tel:0895241646" className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#F5EBD2]/50 to-white rounded-xl border border-[#789568]/20 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                    <img src="https://i.postimg.cc/9fRJzrDB/khxng-char-wy-(21).png" alt="Groom" className="w-10 h-10 object-contain" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-[#536B3E]">089-524-1646</p>
                    <p className="font-serif text-sm text-[#789568]">เจ้าบ่าว (ไมค์)</p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-[#536B3E] mb-4 flex items-center gap-2">
                <img src="https://cdn-icons-png.flaticon.com/256/739/739144.png" alt="LINE" className="w-6 h-6 object-contain" />
                LINE OpenChat / กลุ่มไลน์
              </h3>
              <a href="https://line.me/ti/g2/E0FCGaQ7sQEvrWL4dVANeuzHaQTFgsYquTETpw?utm_source=invitation&utm_medium=link_copy&utm_campaign=default" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#F5EBD2]/50 to-white rounded-xl border border-[#789568]/20 hover:shadow-lg transition-all">
                <div className="w-14 h-14 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                  <img src="https://cdn-icons-png.flaticon.com/256/739/739144.png" alt="LINE Logo" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <p className="font-serif font-bold text-[#536B3E]">PARN ♡ MIKE | THE WEDDING LOUNGE</p>
                  <p className="font-serif text-sm text-[#789568] mt-1">ติดตามข่าวสารและสอบถามการเดินทาง</p>
                </div>
              </a>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-[#536B3E] mb-4 flex items-center gap-2">
                <img src="https://i.postimg.cc/NjPdg1jR/khxng-char-wy-(20).png" alt="Website" className="w-6 h-6 object-contain" />
                Visit Our Website / เว็บไซต์งานแต่ง
              </h3>
              <a href="/wishes" className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#F5EBD2]/50 to-white rounded-xl border border-[#789568]/20 hover:shadow-lg transition-all">
                <div className="w-14 h-14 rounded-full bg-[#789568]/10 flex items-center justify-center flex-shrink-0">
                  <img src="https://i.postimg.cc/NjPdg1jR/khxng-char-wy-(20).png" alt="Website Icon" className="w-10 h-10 object-contain" />
                </div>
                <div>
                  <p className="font-serif font-bold text-[#536B3E]">Wishes &amp; Gift / ส่งคำอวยพรและร่วมแสดงความยินดี</p>
                  <p className="font-serif text-sm text-[#789568]">parn-mike-wedding.vercel.app/wishes</p>
                </div>
              </a>
            </div>

            <div className="bg-[#C9A45C]/10 border-2 border-[#C9A45C]/30 rounded-2xl p-6">
              <h4 className="font-serif font-bold text-[#536B3E] mb-3 flex items-center gap-2">
                <Lightbulb size={20} className="text-[#C9A45C]" />
                Helpful Tips / ข้อแนะนำสำหรับแขก
              </h4>
              <ul className="font-serif text-sm text-[#536B3E] space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>เผื่อเวลามาถึงก่อนสักเล็กน้อยสำหรับลงทะเบียน</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>แต่งกายโทนครีม ทอง หรือเขียวเซจ มาร่วมฉลองด้วยกัน</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>มีซุ้มของว่างและเครื่องดื่มบริการหลังแห่ขันหมาก</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>มีที่จอดรถภายในบริเวณงาน</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>มีเกมและจับรางวัลในงานเลี้ยง ลุ้น Smart Watch ลำโพง Aiwa และอีกหลายรางวัล — ตอบรับ RSVP ไว้ก่อน และอยู่ในงานตอนประกาศรางวัลนะคะ</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#789568] mt-1">✓</span>
                  <span>ขอบคุณที่มาร่วมเป็นส่วนหนึ่งของวันสำคัญของเรา</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative bg-gradient-to-r from-[#536B3E] to-[#3a4d2e] text-white py-12 mt-16 border-t border-[#789568]/20">
        <PeekCat cat={2} className="left-6 sm:left-16" />
        <div className="max-w-6xl mx-auto px-4 text-center space-y-3">
          <p className="font-serif text-lg font-semibold text-[#B7A286]">PARN & MIKE</p>
          <p className="text-sm text-[#B7A286]">© 2026 Our Special Day. All our love.</p>
          <p className="text-xs text-[#B7A286]/80"><Link href="/made-with-love" className="hover:text-[#F5EBD2] underline decoration-dotted underline-offset-4">Created by Bride Parn</Link></p>
          <div className="pt-1"><FbPageLink /></div>
        </div>
      </footer>
    </div>
  )
}
