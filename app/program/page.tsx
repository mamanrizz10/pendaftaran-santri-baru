import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";
import Particles from "../components/Particles";

export const metadata = {
  title: "Program Pendidikan - Ponpes Assalam Kubar",
};

const jadwal = [
  { waktu: '04.00', kegiatan: 'Sholat Subuh Berjamaah & Tahfidz', icon: '🌙' },
  { waktu: '06.00', kegiatan: 'Olahraga & Persiapan Sekolah', icon: '⚽' },
  { waktu: '07.00', kegiatan: 'Kegiatan Belajar Mengajar', icon: '📖' },
  { waktu: '12.00', kegiatan: 'Sholat Dzuhur & Makan Siang', icon: '🕛' },
  { waktu: '13.00', kegiatan: 'KBM Sesi 2', icon: '✏️' },
  { waktu: '15.30', kegiatan: 'Sholat Ashar & Kajian Sore', icon: '🕌' },
  { waktu: '18.00', kegiatan: 'Sholat Maghrib & Mengaji', icon: '📿' },
  { waktu: '19.30', kegiatan: 'Sholat Isya & Belajar Malam', icon: '🌟' },
  { waktu: '21.30', kegiatan: 'Istirahat', icon: '😴' },
];

export default function ProgramPage() {
  return (
    <div>
      {/* Hero */}
      <section className="animated-gradient text-white py-20 relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Program <span className="shimmer-text">Pendidikan</span>
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Dua jenjang pendidikan berkualitas yang memadukan ilmu agama dan pengetahuan umum
          </p>
        </div>
      </section>

      {/* Program Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Pilih Jenjang Anda</h2>
              <p className="text-gray-600">Program unggulan untuk masa depan santri yang gemilang</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* MTs */}
            <ScrollReveal direction="left">
              <div className="card-hover bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-primary transition-all h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="text-5xl animate-float">📚</div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Madrasah Tsanawiyah</h2>
                    <span className="text-sm text-gray-500 bg-green-100 px-2 py-0.5 rounded-full">(Setara SMP)</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Fondasi kuat untuk masa depan gemilang! Kami padukan kurikulum nasional dengan pendidikan agama yang mendalam.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    { title: 'Program Tahfidz Intensif', desc: 'Target hafalan 3-5 juz selama 3 tahun' },
                    { title: 'Bahasa Arab & Inggris', desc: 'Komunikasi aktif sehari-hari' },
                    { title: 'Pengembangan Karakter', desc: 'Pembinaan akhlak dan kepemimpinan' },
                    { title: 'Kurikulum Nasional', desc: 'Sesuai standar Kemendikbud & Kemenag' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-primary font-bold flex-shrink-0">✓</span>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/pendaftaran" className="glow-btn block text-center bg-primary hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition">
                  Daftar MTs Sekarang →
                </Link>
              </div>
            </ScrollReveal>

            {/* MA */}
            <ScrollReveal direction="right">
              <div className="card-hover bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-primary transition-all h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="text-5xl animate-float-delay">🎓</div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Madrasah Aliyah</h2>
                    <span className="text-sm text-gray-500 bg-green-100 px-2 py-0.5 rounded-full">(Setara SMA)</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Persiapan maksimal menuju perguruan tinggi impian! Santri kami unggul  akademik, kuat dalam ilmu agama dan Beradab.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    { title: 'Persiapan UTBK & SBMPTN', desc: 'Bimbingan intensif masuk PTN favorit' },
                    { title: 'Kajian Kitab Kuning', desc: 'Mendalami ilmu agama dari sumber asli' },
                    { title: 'Kelas Peminatan', desc: 'Bahasa Inggris, IPS, dan Keagamaan' },
                    { title: 'Ekstrakurikuler Lengkap', desc: 'Olahraga, seni, dan organisasi' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                      <span className="text-primary font-bold flex-shrink-0">✓</span>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/pendaftaran" className="glow-btn block text-center bg-primary hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition">
                  Daftar MA Sekarang →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Jadwal Kegiatan */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Jadwal Kegiatan Harian</h2>
          </ScrollReveal>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {jadwal.map((item, i) => (
              <ScrollReveal key={i} delay={((i % 5) * 100) as 0 | 100 | 200 | 300 | 400}>
                <div className={`flex items-center gap-4 px-6 py-4 border-b border-gray-50 hover:bg-green-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-green-50/40'}`}>
                  <span className="text-xl w-6 flex-shrink-0">{item.icon}</span>
                  <span className="text-primary font-bold text-sm w-14 flex-shrink-0">{item.waktu}</span>
                  <div className="w-px h-6 bg-green-200 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm">{item.kegiatan}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 animated-gradient text-white relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-4">Tertarik dengan Program Kami?</h2>
            <p className="text-green-100 mb-8 max-w-xl mx-auto">Daftar sekarang dan jadilah bagian dari keluarga besar Ponpes Assalam!</p>
            <Link href="/pendaftaran" className="glow-btn inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl transition transform hover:scale-105">
              🚀 Daftar Sekarang
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
