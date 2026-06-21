import Link from 'next/link'

const serviceSteps = [
  {
    step: 1,
    title: 'Pendaftaran Online',
    desc: 'Pengunjung mengakses website dan mengisi formulir pendaftaran rehabilitasi secara online.',
    details: [
      'Isi data pribadi (nama, NIK, alamat)',
      'Isi data kesehatan',
      'Isi data keluarga/wali',
      'Pilih jenis layanan yang dibutuhkan',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    step: 2,
    title: 'Verifikasi Data',
    desc: 'Admin memverifikasi data pendaftaran yang telah masuk melalui sistem.',
    details: [
      'Cek kelengkapan data',
      'Validasi informasi kontak',
      'Konfirmasi jenis layanan',
      'Assign ke tim asesmen',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    step: 3,
    title: 'Jadwal Asesmen',
    desc: 'Admin menentukan jadwal asesmen untuk calon pendaftar.',
    details: [
      'Tentukan tanggal asesmen',
      'Tentukan jam asesmen',
      'Tentukan lokasi asesmen',
      'Catatan admin (jika ada)',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: 4,
    title: 'Asesmen',
    desc: 'Calon pendaftar hadir untuk menjalani proses asesmen/konseling awal.',
    details: [
      'Wawancara awal',
      'Penilaian kondisi',
      'Penentuan program',
      'Persetujuan program',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    step: 5,
    title: 'Program Rehabilitasi',
    desc: 'Pendaftar menjalani program rehabilitasi sesuai dengan jenis layanan.',
    details: [
      'Rawat inap / Rawat jalan',
      'Terapi individu & kelompok',
      'Pembinaan karakter',
      'Pemantauan progress',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    step: 6,
    title: 'Selesai / Pemantauan',
    desc: 'Program selesai dan dilakukan pemantauan pasca rehabilitasi.',
    details: [
      'Evaluasi akhir',
      'Sertifikat penyelesaian',
      'Follow-up berkala',
      'Pencegahan kekambuhan',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function ServiceFlowPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Alur Layanan</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Proses layanan rehabilitasi di BNN Sidoarjo dari pendaftaran hingga penyelesaian program
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-8 md:space-y-12">
            {serviceSteps.map((item, index) => (
              <div
                key={item.step}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-[#F8DF08] rounded-full flex items-center justify-center shadow-md mx-auto md:mx-0">
                  <span className="text-gray-900 font-bold text-xl">{item.step}</span>
                </div>

                {/* Content */}
                <div
                  className={`mt-4 md:mt-0 md:w-1/2 ${
                    index % 2 === 1 ? 'md:pl-8' : 'md:pr-8'
                  } ${index % 2 === 1 ? 'md:text-left' : 'md:text-right'}`}
                >
                  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${
                    index % 2 === 1 ? 'md:text-left' : 'md:text-right'
                  }`}>
                    <div className={`flex items-center mb-3 ${
                      index % 2 === 1 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}>
                      <div className="w-10 h-10 bg-[#F8DF08]/20 rounded-lg flex items-center justify-center mr-3 text-gray-950 font-bold">
                        {item.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                    <ul className={`space-y-2 text-sm text-gray-600 ${
                      index % 2 === 1 ? '' : 'md:text-right'
                    }`}>
                      {item.details.map((detail, i) => (
                        <li key={i} className="flex items-center">
                          <svg className="w-4 h-4 text-gray-950 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-white border border-[#F8DF08]/40 rounded-xl p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Siap untuk Memulai?
          </h3>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Daftarkan diri atau keluarga Anda untuk layanan rehabilitasi 
            dan mulai perjalanan menuju pemulihan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 border-2 border-gray-300 text-gray-700 
                       font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Hubungi Kami
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
