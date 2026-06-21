export default function ProfilePage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Profil BNN Sidoarjo</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mengenal lebih dekat Badan Narkotika Nasional Kabupaten Sidoarjo
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* About Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Tentang BNN Sidoarjo</h2>
            </div>
            <div className="p-6 space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong className="text-gray-900">Badan Narkotika Nasional Kabupaten Sidoarjo (BNN Sidoarjo)</strong> 
                adalah instansi pemerintah yang dibentuk untuk menangani permasalahan 
                penyalahgunaan dan peredaran gelap narkoba di wilayah Kabupaten Sidoarjo.
              </p>
              <p>
                BNN Sidoarjo bertanggung jawab langsung kepada Bupati Sidoarjo melalui 
                Sekretaris Daerah, dengan koordinasi dengan BNN Provinsi Jawa Timur 
                dan BNN Republik Indonesia.
              </p>
            </div>
          </div>

          {/* Tasks Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#F8DF08] px-6 py-4">
              <h2 className="text-xl font-bold text-gray-900">Tugas dan Fungsi</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-[#F8DF08]/20 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Pencegahan
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm ml-11">
                    <li>• Kampanye anti-narkoba</li>
                    <li>• Edukasi masyarakat</li>
                    <li>• Pembinaan generasi muda</li>
                    <li>• Sosialisasi bahaya narkoba</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </span>
                    Penegakan Hukum
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm ml-11">
                    <li>• Pemberantasan peredaran narkoba</li>
                    <li>• Penindakan hukum</li>
                    <li>• Operasi gabungan</li>
                    <li>• Pengawasan keluar masuk wilayah</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </span>
                    Rehabilitasi
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm ml-11">
                    <li>• Program rawat inap</li>
                    <li>• Program rawat jalan</li>
                    <li>• Konseling</li>
                    <li>• Pemulihan pasca rehabilitasi</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </span>
                    Koordinasi
                  </h3>
                  <ul className="space-y-2 text-gray-700 text-sm ml-11">
                    <li>• Koordinasi dengan instansi terkait</li>
                    <li>• Kerjasama dengan NGO</li>
                    <li>• Kemitraan dengan healthcare</li>
                    <li>• Komunikasi dengan masyarakat</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Vision Mission */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-[#F8DF08] px-6 py-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Visi
                </h2>
              </div>
              <div className="p-6">
                <p className="text-gray-700 italic">
                  &quot;Terciptanya Sidoarjo bebas dari penyalahgunaan dan peredaran gelap 
                  narkoba menuju masyarakat yang sehat dan produktif.&quot;
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-[#F8DF08] px-6 py-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  Misi
                </h2>
              </div>
              <div className="p-6">
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-gray-950 font-bold mr-2">1.</span>
                    Mencegah penyalahgunaan narkoba di masyarakat
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-950 font-bold mr-2">2.</span>
                    Memberikan layanan rehabilitasi yang komprehensif
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-950 font-bold mr-2">3.</span>
                    Memberdayakan masyarakat dalam pencegahan narkoba
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-950 font-bold mr-2">4.</span>
                    Meningkatkan koordinasi dengan stakeholder terkait
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
