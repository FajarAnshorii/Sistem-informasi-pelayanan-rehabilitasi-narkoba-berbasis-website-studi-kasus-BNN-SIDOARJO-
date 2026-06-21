import Link from 'next/link'

export default function RehabilitationInformationPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Informasi Rehabilitasi</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pahami lebih lanjut tentang program rehabilitasi narkoba BNN Sidoarjo
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* What is Rehabilitation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Apa Itu Rehabilitasi?</h2>
            </div>
            <div className="p-6 space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong className="text-gray-900">Rehabilitasi narkoba</strong> adalah proses pemulihan 
                yang sistematis dan terstruktur untuk membantu individu yang mengalami 
                penyalahgunaan zat adiktif kembali ke kondisi fisik, mental, dan sosial 
                yang optimal.
              </p>
              <p>
                Program rehabilitasi BNN Sidoarjo dirancang untuk memberikan penanganan 
                holistik yang mencakup aspek medis, psikologis, dan sosial guna 
                memastikan pemulihan yang menyeluruh dan berkelanjutan.
              </p>
            </div>
          </div>

          {/* Purpose */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Tujuan Rehabilitasi</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Pemulihan Fisik',
                    desc: 'Mengatasi ketergantungan zat dan memulihkan kondisi tubuh'
                  },
                  {
                    title: 'Kesehatan Mental',
                    desc: 'Mengatasi gangguan psikologis akibat penyalahgunaan narkoba'
                  },
                  {
                    title: 'Keterampilan Hidup',
                    desc: 'Membekali keterampilan untuk kembali ke masyarakat'
                  },
                  {
                    title: 'Pencegahan Kekambuhan',
                    desc: 'Memberikan strategi untuk menghindari kekambuhan'
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-[#F8DF08]/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-gray-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Who Can Register */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Siapa Yang Bisa Mendaftar?</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Siapa pun yang membutuhkan bantuan untuk masalah penyalahgunaan narkoba 
                dapat mendaftar untuk layanan rehabilitasi BNN Sidoarjo:
              </p>
              <ul className="space-y-3">
                {[
                  'Individu yang ingin pulih dari ketergantungan narkoba',
                  'Keluarga yang memiliki anggota dengan masalah narkoba',
                  'Korban penyalahgunaan narkoba yang membutuhkan bantuan profesional',
                  'Masyarakat umum yang ingin mengetahui informasi rehabilitasi',
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <svg className="w-5 h-5 text-gray-950 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Manfaat Layanan Rehabilitasi</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Konseling Profesional', desc: 'Sesi dengan konselor bersertifikat' },
                  { title: 'Terapi Terstruktur', desc: 'Program terapi berbasis bukti' },
                  { title: 'Dukungan Komunitas', desc: 'Grup dukungan dari sesama pemulihan' },
                  { title: 'Pemantauan Rutin', desc: 'Evaluasi progress secara berkala' },
                  { title: 'Keterlibatan Keluarga', desc: 'Terapi keluarga terpadu' },
                  { title: 'Follow-up Program', desc: 'Pemantauan pasca rehabilitasi' },
                ].map((item, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-[#F8DF08]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-gray-950 font-bold">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Types of Services */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Jenis Layanan</h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Rawat Inap */}
              <div className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                    1
                  </span>
                  Rawat Inap
                </h3>
                <p className="text-gray-700 mb-3">
                  Program rehabilitasi intensif dengan tinggal di fasilitas BNN selama 
                  periode tertentu (30-90 hari).
                </p>
                <ul className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Detoksifikasi terawasi
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Terapi individu harian
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Terapi kelompok
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Pembinaan karakter
                  </li>
                </ul>
              </div>

              {/* Rawat Jalan */}
              <div className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                    2
                  </span>
                  Rawat Jalan
                </h3>
                <p className="text-gray-700 mb-3">
                  Program rehabilitasi tanpa tinggal di fasilitas, dengan jadwal kunjungan 
                  rutin untuk terapi dan konseling.
                </p>
                <ul className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Konseling mingguan
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Terapi okupasi
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Kontrol rutin
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Tes urine periodik
                  </li>
                </ul>
              </div>

              {/* Konseling */}
              <div className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <span className="w-8 h-8 bg-[#F8DF08] text-gray-900 rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                    3
                  </span>
                  Konseling
                </h3>
                <p className="text-gray-700 mb-3">
                  Sesi konseling individu dan keluarga untuk mendukung proses pemulihan 
                  dan mencegah kekambuhan.
                </p>
                <ul className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Konseling individu
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Terapi keluarga
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Support group
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-gray-950 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Crisis intervention
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-white border border-[#F8DF08]/40 rounded-xl p-8 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Tertarik untuk Mendaftar?
            </h3>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              Isi formulir pendaftaran online dan tim kami akan menghubungi Anda 
              untuk langkah selanjutnya.
            </p>
            <Link
              href="/registration"
              className="inline-flex items-center px-6 py-3 bg-[#F8DF08] text-gray-900 font-bold rounded-lg 
                       hover:bg-[#e0c907] transition-colors"
            >
              Daftar Sekarang
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
