import ScrollReveal from "../components/ScrollReveal";

export const metadata = {
  title: "Fasilitas - Ponpes Assalam Kubar",
};

const fasilitas = [
  { icon: '🕌', title: 'Masjid Megah', desc: 'Masjid luas ber-AC untuk ibadah dan kajian ilmu setiap hari' },
  { icon: '🏠', title: 'Asrama Nyaman', desc: 'Asrama terpisah putra-putri dengan kamar bersih dan aman' },
  { icon: '📚', title: 'Perpustakaan Digital', desc: 'Ribuan koleksi buku fisik dan digital untuk referensi belajar' },
  { icon: '💻', title: 'Lab Komputer', desc: 'Teknologi modern untuk pembelajaran digital dan riset' },
  { icon: '⚽', title: 'Lapangan Olahraga', desc: 'Futsal, basket, voli untuk menjaga kesehatan santri' },
  { icon: '🍽️', title: 'Katering Sehat', desc: 'Makan gratis 3x sehari dengan menu bergizi dan halal' },
  { icon: '🏥', title: 'Klinik Kesehatan', desc: 'Layanan kesehatan 24 jam untuk santri yang membutuhkan' },
  { icon: '🎨', title: 'Ruang Seni & Kreativitas', desc: 'Fasilitas pengembangan bakat seni dan keterampilan' },
];

export default function FasilitasPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Fasilitas Kami</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Fasilitas lengkap dan modern untuk mendukung proses belajar santri secara optimal
          </p>
        </div>
      </section>

      {/* Fasilitas Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {fasilitas.map((item, i) => (
              <ScrollReveal key={i} delay={([100,200,300,100,200,300,100,200,300][i]) as 100|200|300}>
                <div className="card-hover text-center p-6 bg-gradient-to-br from-green-50 to-white rounded-xl border border-green-100 shadow-md">
                  <div className="text-5xl mb-4 animate-float-slow">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-2 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Lingkungan Belajar yang Kondusif</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '🌿', title: 'Lingkungan Hijau & Asri', desc: 'Area ponpes dikelilingi pepohonan rindang yang menciptakan suasana belajar yang tenang dan nyaman.' },
              { icon: '🔒', title: 'Keamanan 24 Jam', desc: 'Sistem keamanan terpadu dengan petugas keamanan yang berjaga sepanjang waktu untuk ketenangan orang tua.' },
              { icon: '📶', title: 'Akses Internet Terkontrol', desc: 'Koneksi internet cepat dengan filter konten untuk mendukung pembelajaran digital yang aman.' },
              { icon: '🚌', title: 'Transportasi Tersedia', desc: 'Layanan antar-jemput untuk kegiatan luar ponpes dan keperluan santri.' },
            ].map((item, i) => (
              <ScrollReveal key={i} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="card-hover flex gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100">
                  <div className="text-4xl flex-shrink-0 animate-float">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
