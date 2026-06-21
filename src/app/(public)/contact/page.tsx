export default function ContactPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Kontak Kami</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hubungi kami untuk informasi lebih lanjut tentang layanan rehabilitasi BNN Sidoarjo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-[#F8DF08] px-6 py-4">
                <h2 className="text-xl font-bold text-gray-900">Informasi Kontak</h2>
              </div>
              <div className="p-6 space-y-6">
                {/* Address */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#F8DF08]/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-gray-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Jl. Ahmad Yani No. 123<br />
                      Kabupaten Sidoarjo<br />
                      Jawa Timur 61212
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                    <p className="text-gray-600 text-sm">
                      (031) 894-1234<br />
                      (031) 894-5678
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600 text-sm">
                      info@bnn-sidoarjo.id<br />
                      rehab@bnn-sidoarjo.id
                    </p>
                  </div>
                </div>

                {/* Service Hours */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Jam Layanan</h3>
                    <p className="text-gray-600 text-sm">
                      Senin - Jumat: 08.00 - 16.00 WIB<br />
                      Sabtu: 08.00 - 12.00 WIB<br />
                      Minggu & Hari Libur: Tutup
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-[#F8DF08] px-6 py-4">
                <h2 className="text-xl font-bold text-gray-900">Lokasi</h2>
              </div>
              <div className="p-6">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 md:h-80 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="font-medium">Peta Lokasi</p>
                    <p className="text-sm mt-1">BNN Sidoarjo, Jl. Ahmad Yani No. 123</p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong className="text-gray-900">Aksesibilitas:</strong><br />
                    Terletak di pusat kota Sidoarjo, mudah diakses dengan kendaraan pribadi 
                    maupun transportasi umum. Tersedia area parkir untuk pengunjung.
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 rounded-xl border border-red-200 overflow-hidden">
              <div className="bg-red-600 px-6 py-4">
                <h2 className="text-xl font-semibold text-white flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Kontak Darurat
                </h2>
              </div>
              <div className="p-6">
                <p className="text-gray-700 text-sm mb-4">
                  Untuk keadaan darurat yang memerlukan respons segera:
                </p>
                <div className="flex items-center justify-center bg-white rounded-lg p-4 border border-red-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">184</p>
                    <p className="text-sm text-gray-600">Hotline BNN Nasional</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Hotline tersedia 24 jam untuk konsultasi dan pelaporan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Pertanyaan Umum</h2>
            </div>
            <div className="p-6 space-y-4">
              {[
                {
                  q: 'Bagaimana cara mendaftar rehabilitasi?',
                  a: 'Anda dapat mendaftar secara online melalui formulir pendaftaran di website ini atau langsung datang ke kantor BNN Sidoarjo.'
                },
                {
                  q: 'Apakah layanan rehabilitasi gratis?',
                  a: 'Layanan rehabilitasi di BNN Sidoarjo diberikan secara gratis untuk masyarakat Sidoarjo.'
                },
                {
                  q: 'Berapa lama durasi program rehabilitasi?',
                  a: 'Durasi program bervariasi tergantung kebutuhan, mulai dari 30 hari hingga 90 hari untuk program rawat inap.'
                },
                {
                  q: 'Apakah data pendaftaran dijaga kerahasiaannya?',
                  a: 'Ya, seluruh data pendaftar dijaga kerahasiaannya sesuai dengan ketentuan perlindungan data pribadi.'
                },
              ].map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <h4 className="font-medium text-gray-900 mb-2">{item.q}</h4>
                  <p className="text-sm text-gray-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
