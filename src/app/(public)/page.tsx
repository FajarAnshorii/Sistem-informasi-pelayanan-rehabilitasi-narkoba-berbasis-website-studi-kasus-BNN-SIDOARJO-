'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const slides = [
  '/hero/slide1.jpg',
  '/hero/slide2.jpg',
  '/hero/slide3.jpg',
  '/hero/slide4.jpg',
]

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const transitionSpeed = 1000 // 1 second transition
  const slideDuration = 6000 // 6 seconds per slide

  // Append first slide to the end for seamless infinite looping
  const extendedSlides = [...slides, slides[0]]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => prevIndex + 1)
      setIsTransitioning(true)
    }, slideDuration)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (currentIndex === extendedSlides.length - 1) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false)
        setCurrentIndex(0)
      }, transitionSpeed)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, extendedSlides.length])

  const handleIndicatorClick = (index: number) => {
    setIsTransitioning(true)
    setCurrentIndex(index)
  }

  return (
    <div>
      {/* Hero Section with Background Carousel */}
      <section className="relative overflow-hidden h-[500px] md:h-[600px] flex items-center justify-center bg-gray-900">
        
        {/* Background Slideshow Container */}
        <div 
          className={`absolute inset-0 flex ${isTransitioning ? 'transition-transform duration-1000 ease-in-out' : ''}`}
          style={{ 
            width: `${extendedSlides.length * 100}%`,
            transform: `translateX(-${(currentIndex * 100) / extendedSlides.length}%)` 
          }}
        >
          {extendedSlides.map((slide, index) => (
            <div 
              key={index}
              className="h-full w-full bg-cover bg-center flex-shrink-0"
              style={{ 
                backgroundImage: `url(${slide})`,
                width: `${100 / extendedSlides.length}%`
              }}
            />
          ))}
        </div>

        {/* Soft Dark Overlay to ensure readability */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Foreground Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white tracking-tight">
              Sistem Informasi Layanan Rehabilitasi
            </h1>
            <p className="text-xl md:text-2xl text-[#F8DF08] font-bold mb-4">
              BNN Kabupaten Sidoarjo
            </p>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Memberikan akses informasi dan layanan rehabilitasi bagi masyarakat 
              yang membutuhkan penanganan masalah penyalahgunaan narkoba.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/registration"
                className="px-8 py-3 bg-[#F8DF08] text-gray-950 font-bold rounded-lg 
                         hover:bg-[#e0c907] transition-colors shadow-lg"
              >
                Daftar Sekarang
              </Link>
              <Link
                href="/rehabilitation-information"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg 
                         hover:bg-white/10 transition-colors"
              >
                Pelajari Lebih Lanjut
              </Link>
            </div>
          </div>
        </div>

        {/* Minimalist Slide Indicators */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2.5 z-20">
          {slides.map((_, index) => {
            const activeIndex = currentIndex === slides.length ? 0 : currentIndex
            return (
              <button
                key={index}
                onClick={() => handleIndicatorClick(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? 'bg-[#F8DF08] w-6' : 'bg-white/40 hover:bg-white/70 w-2'
                }`}
                aria-label={`Buka slide ${index + 1}`}
              />
            )
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 border-b-4 border-[#F8DF08] inline-block px-1">24/7</div>
              <div className="text-gray-600 text-sm md:text-base mt-2">Dukungan Layanan</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 border-b-4 border-[#F8DF08] inline-block px-1">100+</div>
              <div className="text-gray-600 text-sm md:text-base mt-2">Pendaftar Tahun Ini</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 border-b-4 border-[#F8DF08] inline-block px-1">85%</div>
              <div className="text-gray-600 text-sm md:text-base mt-2">Tingkat Kesembuhan</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 border-b-4 border-[#F8DF08] inline-block px-1">15+</div>
              <div className="text-gray-600 text-sm md:text-base mt-2">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              BNN Sidoarjo menyediakan berbagai layanan rehabilitasi untuk membantu 
              pemulihan korban penyalahgunaan narkoba.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#F8DF08]/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rawat Inap</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Program rehabilitasi dengan tempat tinggal di fasilitas BNN untuk 
                pemulihan intensif selama 30-90 hari.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Rawat Jalan</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Program rehabilitasi tanpa tinggal di fasilitas, dengan jadwal 
                kunjungan rutin untuk terapi dan konseling.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Konseling</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sesi konseling individu dan keluarga untuk mendukung proses 
                pemulihan dan mencegah kekambuhan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Flow Preview */}
      <section className="bg-gray-50 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Alur Layanan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proses pendaftaran dan layanan rehabilitasi di BNN Sidoarjo
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: 1, title: 'Pendaftaran', desc: 'Isi formulir online' },
              { step: 2, title: 'Verifikasi', desc: 'Admin memverifikasi data' },
              { step: 3, title: 'Asesmen', desc: 'Jadwal asesmen ditentukan' },
              { step: 4, title: 'Pelayanan', desc: 'Program rehabilitasi' },
              { step: 5, title: 'Selesai', desc: 'Pemenuhan layanan' },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-200">
                  <div className="w-10 h-10 bg-[#F8DF08] text-gray-900 rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold">
                    {item.step}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                {index < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/service-flow"
              className="inline-flex items-center text-gray-950 font-bold border-b-2 border-[#F8DF08] hover:border-gray-950 transition-colors pb-1"
            >
              Lihat Alur Lengkap
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F8DF08]/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4">
            Butuh Bantuan?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Jangan ragu untuk menghubungi kami. Tim profesional kami siap membantu 
            Anda atau keluarga Anda dalam proses pemulihan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-[#F8DF08] text-gray-950 font-bold rounded-lg 
                       hover:bg-[#e0c907] transition-colors"
            >
              Hubungi Kami
            </Link>
            <Link
              href="/registration"
              className="px-8 py-3 border-2 border-gray-700 text-gray-300 font-semibold rounded-lg 
                       hover:bg-white/5 transition-colors"
            >
              Daftar Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
