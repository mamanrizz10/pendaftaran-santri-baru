import ScrollReveal from "../components/ScrollReveal";
import Particles from "../components/Particles";
import Link from "next/link";

export const metadata = {
  title: "Profil - Ponpes Assalam Kubar",
};

export default function ProfilPage() {
  return (
    <div>
      {/* Hero */}
      <section className="animated-gradient text-white py-20 relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Profil <span className="shimmer-text">Ponpes Assalam</span>
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Mengenal lebih dekat Pondok Pesantren As-Salam Arya Kemuning Kutai Barat
          </p>
        </div>
      </section>

      {/* Tentang Ponpes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-5">
                <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                  🏛️ Tentang Kami
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Yayasan Ponpes As-Salam Arya Kemuning</h2>
                <p className="text-gray-600 leading-relaxed">
                  Pondok Pesantren As-Salam Arya Kemuning adalah lembaga pendidikan Islam yang berlokasi di Simpang Raya, Kecamatan Barong Tongkok, Kabupaten Kutai Barat, Kalimantan Timur.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Kami berkomitmen untuk mencetak generasi muslim yang berilmu, berakhlak mulia, dan siap menghadapi tantangan zaman dengan tetap berpegang teguh pada nilai-nilai Islam.
                </p>
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Alamat</p>
                    <p className="text-gray-600 text-sm">Simpang Raya, Kec. Barong Tongkok, Kabupaten Kutai Barat, Kalimantan Timur</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🕌', label: 'Nama', value: 'Ponpes As-Salam' },
                  { icon: '📍', label: 'Lokasi', value: 'Barong Tongkok, Kubar' },
                  { icon: '🎓', label: 'Jenjang', value: 'MTs & MA' },
                  { icon: '📅', label: 'T.A', value: '2026/2027' },
                ].map((item, i) => (
                  <div key={i} className="card-hover bg-gradient-to-br from-green-50 to-white p-5 rounded-2xl shadow-md border border-green-100 text-center">
                    <div className="text-3xl mb-2 animate-float-slow">{item.icon}</div>
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="font-bold text-gray-800 text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Visi & Misi</h2>
              <p className="text-gray-600">Landasan dan arah perjuangan Ponpes Assalam</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full">
                <div className="bg-gradient-to-r from-primary to-secondary p-6">
                  <div className="text-4xl mb-2">🌟</div>
                  <h3 className="text-white font-bold text-2xl">Visi</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed italic text-lg">
                    "Menjadi lembaga pendidikan Islam terkemuka yang melahirkan generasi Qurani, berakhlak mulia, berprestasi, dan bermanfaat bagi agama, bangsa, dan negara."
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full">
                <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
                  <div className="text-4xl mb-2">🎯</div>
                  <h3 className="text-white font-bold text-2xl">Misi</h3>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    'Menyelenggarakan pendidikan Islam yang berkualitas dan terpadu',
                    'Membentuk karakter santri yang berakhlak mulia dan disiplin',
                    'Mengembangkan potensi akademik dan non-akademik santri',
                    'Menciptakan lingkungan belajar yang kondusif dan islami',
                    'Mempersiapkan santri untuk melanjutkan ke jenjang pendidikan tinggi',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-primary text-xs font-bold">✓</span>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Struktur Organisasi</h2>
              <p className="text-gray-600">Pengurus Pondok Pesantren As-Salam Arya Kemuning</p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {/* Pimpinan */}
            <ScrollReveal>
              <div className="card-hover bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-2xl shadow-lg text-center">
                <div className="text-4xl mb-2">👨‍🏫</div>
                <p className="text-green-100 text-sm mb-1">Pimpinan Pondok</p>
                <p className="font-bold text-xl">KH. [Nama Pimpinan]</p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { jabatan: 'Ketua Yayasan', nama: '[Nama Ketua]', icon: '🏛️' },
                { jabatan: 'Kepala Madrasah', nama: '[Nama Kepala]', icon: '🎓' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={((i + 1) * 100) as 100 | 200}>
                  <div className="card-hover bg-gradient-to-br from-green-50 to-white p-6 rounded-2xl shadow-md border border-green-100 text-center">
                    <div className="text-3xl mb-2 animate-float-slow">{item.icon}</div>
                    <p className="text-gray-500 text-sm mb-1">{item.jabatan}</p>
                    <p className="font-bold text-gray-800">{item.nama}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { jabatan: 'Bid. Kurikulum', nama: '[Nama]', icon: '📚' },
                { jabatan: 'Bid. Kesiswaan', nama: '[Nama]', icon: '👥' },
                { jabatan: 'Bid. Keuangan', nama: '[Nama]', icon: '💼' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={((i + 1) * 100) as 100 | 200 | 300}>
                  <div className="card-hover bg-white p-5 rounded-2xl shadow-md border border-gray-100 text-center">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <p className="text-gray-500 text-xs mb-1">{item.jabatan}</p>
                    <p className="font-semibold text-gray-800 text-sm">{item.nama}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 animated-gradient text-white relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl font-bold mb-4">Tertarik Bergabung?</h2>
            <p className="text-green-100 mb-8 max-w-xl mx-auto">Daftarkan putra/putri Anda sekarang dan jadilah bagian dari keluarga besar Ponpes Assalam!</p>
            <Link href="/pendaftaran" className="glow-btn inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl transition transform hover:scale-105">
              🚀 Daftar Sekarang
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
