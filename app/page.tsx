import Link from "next/link";
import ScrollReveal from "./components/ScrollReveal";
import Particles from "./components/Particles";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="animated-gradient text-white py-28 relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-5 inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold animate-pulse">
            ✨ Kuota Terbatas - Daftar Sekarang!
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Ponpes Assalam Kubar<br />
            <span className="shimmer-text">Istiqomah Ibadah Hidup Berkah</span>
          </h1>
          <p className="text-xl mb-4 text-green-50 max-w-3xl mx-auto">
            Bergabunglah dengan ribuan alumni sukses yang telah menimba ilmu di Ponpes Assalam Kubar
          </p>
          <p className="text-lg text-green-100 mb-10">
            📍 Pondok Pesantren Assalam Kalimantan Timur | Tahun Ajaran 2026/2027
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pendaftaran"
              className="glow-btn bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl transition transform hover:scale-105"
            >
              🚀 Daftar Sekarang - Gratis!
            </Link>
            <Link
              href="/fasilitas"
              className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-full font-semibold text-lg border-2 border-white/30 transition"
            >
              Lihat Fasilitas
            </Link>
          </div>
        </div>
      </section>



      {/* Keunggulan */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Mengapa Memilih Ponpes Assalam?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Lebih dari sekadar belajar, kami membentuk karakter unggul yang siap menghadapi masa depan
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: '🌟', title: 'Metode Pembelajaran Terpadu', desc: 'Kombinasi sempurna antara ilmu agama dan pengetahuan umum', delay: 100 },
              { icon: '👨‍🏫', title: 'Ustadz Berpengalaman', desc: 'Dibimbing langsung oleh para ustadz lulusan universitas ternama', delay: 200 },
              { icon: '🏆', title: 'Prestasi Gemilang', desc: 'Ratusan alumni diterima di PTN dan universitas luar negeri', delay: 300 },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={item.delay as 100 | 200 | 300}>
                <div className="card-hover bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-md text-center border border-green-100">
                  <div className="text-5xl mb-4 animate-float-slow">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-2 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Program Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Pilih Jenjang Pendidikan</h2>
              <p className="text-lg text-gray-600">Dua program unggulan untuk masa depan santri yang gemilang</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <div className="card-hover bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-primary transition-all">
                <div className="text-5xl mb-4 animate-float">📚</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Madrasah Tsanawiyah</h3>
                <p className="text-sm text-gray-500 mb-4">Setara SMP • 3 Tahun</p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  Fondasi kuat untuk masa depan gemilang dengan kurikulum nasional dan pendidikan agama mendalam.
                </p>
                <Link href="/program" className="inline-block bg-primary hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition">
                  Lihat Program →
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="card-hover bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-primary transition-all">
                <div className="text-5xl mb-4 animate-float-delay">🎓</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">Madrasah Aliyah</h3>
                <p className="text-sm text-gray-500 mb-4">Setara SMA • 3 Tahun</p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  Persiapan maksimal menuju perguruan tinggi impian dengan bimbingan UTBK intensif.
                </p>
                <Link href="/program" className="inline-block bg-primary hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition">
                  Lihat Program →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Kata Alumni Kami</h2>
              <p className="text-gray-600">Mereka yang telah merasakan manfaat belajar di Ponpes Assalam</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Ahmad Fauzi', tahun: 'Alumni MTs 2020', text: 'Ponpes Assalam membentuk karakter saya menjadi lebih disiplin dan berakhlak mulia. Ilmu yang saya dapat sangat bermanfaat.', delay: 100 },
              { name: 'Siti Aisyah', tahun: 'Alumni MA 2022', text: 'Berkat bimbingan intensif di sini, saya berhasil diterima di universitas negeri favorit. Terima kasih Ponpes Assalam!', delay: 200 },
              { name: 'Muhammad Rizki', tahun: 'Alumni MA 2023', text: 'Lingkungan yang kondusif dan ustadz yang berpengalaman membuat saya berkembang pesat dalam ilmu agama dan akademik.', delay: 300 },
            ].map((t, i) => (
              <ScrollReveal key={i} delay={t.delay as 100 | 200 | 300}>
                <div className="card-hover bg-gradient-to-br from-green-50 to-white p-6 rounded-xl shadow-md border border-green-100">
                  <div className="text-3xl mb-3">⭐⭐⭐⭐⭐</div>
                  <p className="text-gray-600 text-sm italic mb-4 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.tahun}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 animated-gradient text-white relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Bergabung Bersama Kami?</h2>
            <p className="text-xl mb-8 text-green-50 max-w-2xl mx-auto">
              Kuota terbatas! Daftar sekarang dan raih masa depan gemilang bersama Ponpes Assalam.
            </p>
            <Link
              href="/pendaftaran"
              className="glow-btn inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-12 py-5 rounded-full font-bold text-xl shadow-2xl transition transform hover:scale-105"
            >
              🎓 Ya, Saya Mau Daftar Sekarang!
            </Link>
            <p className="mt-4 text-sm text-green-100">⏰ Pendaftaran ditutup saat kuota penuh</p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
