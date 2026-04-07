import ScrollReveal from "../components/ScrollReveal";
import Particles from "../components/Particles";

export const metadata = {
  title: "Kontak - Ponpes Assalam Kubar",
};

const faq = [
  { q: 'Kapan pendaftaran dibuka?', a: 'Pendaftaran dibuka sepanjang tahun hingga kuota terpenuhi. Segera daftar sebelum kuota habis!' },
  { q: 'Apakah ada biaya pendaftaran?', a: 'Pendaftaran sepenuhnya GRATIS tanpa biaya administrasi apapun Terkecuali untuk kebutuhan Santri.' },
  { q: 'Apakah ada beasiswa?', a: 'Ya, kami menyediakan beasiswa bagi santri berprestasi untuk menjadikan Kader Kader. Hubungi admin untuk info lebih lanjut.' },
];

export default function KontakPage() {
  return (
    <div>
      {/* Hero */}
      <section className="animated-gradient text-white   py-20 relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hubungi <span className="shimmer-text">Kami</span>
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Ada pertanyaan? Kami siap membantu Anda kapan saja
          </p>
        </div>
      </section>

      {/* Kontak Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Cara Menghubungi Kami</h2>
              <p className="text-gray-600">Pilih saluran komunikasi yang paling nyaman untuk Anda</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: '📍', title: 'Alamat', lines: ['Pondok Pesantren Assalam', 'Simpang Raya, Kec. Barong Tongkok, Kabupaten Kutai Barat, Kalimantan Timur'], dir: 'left' },
              { icon: '📞', title: 'Telepon', lines: ['+62 857-5137-9112', 'Senin–Jumat: 08.00–16.00'], dir: 'right' },
              { icon: '💬', title: 'WhatsApp', lines: ['+62 857-5137-9112', 'Respon cepat via chat'], dir: 'left' },
              { icon: '⏰', title: 'Jam Layanan', lines: ['Senin–Jumat: 08.00–16.00', 'Sabtu: 08.00–12.00'], dir: 'right' },
            ].map((item, i) => (
              <ScrollReveal key={i} direction={item.dir as 'left' | 'right'} delay={(i % 2 === 0 ? 100 : 200) as 100 | 200}>
                <div className="card-hover flex gap-4 p-6 bg-gradient-to-br from-green-50 to-white rounded-xl shadow-md border border-green-100 h-full">
                  <div className="text-4xl flex-shrink-0 animate-float-slow">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-gray-600 text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <ScrollReveal>
            <div className="animated-gradient text-white p-10 rounded-2xl text-center shadow-xl relative overflow-hidden">
              <Particles />
              <div className="relative z-10">
                <div className="text-6xl mb-4 animate-float">💬</div>
                <h2 className="text-2xl font-bold mb-3">Chat Langsung via WhatsApp</h2>
                <p className="text-green-50 mb-6 max-w-md mx-auto text-sm">
                  Cara tercepat untuk mendapatkan informasi. Tim kami siap menjawab pertanyaan Anda seputar pendaftaran dan program ponpes.
                </p>
                <a
                  href="https://wa.me/6285751379112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn inline-block bg-white text-green-700 hover:bg-green-50 font-bold px-10 py-4 rounded-full shadow-lg transition transform hover:scale-105"
                >
                  Mulai Chat WhatsApp →
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ */}
          <div className="mt-16">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Pertanyaan Umum</h2>
            </ScrollReveal>
            <div className="space-y-4">
              {faq.map((item, i) => (
                <ScrollReveal key={i} delay={((i % 4) * 100) as 0 | 100 | 200 | 300}>
                  <div className="card-hover bg-white rounded-xl shadow-md p-6 border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <span className="text-primary">❓</span> {item.q}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed pl-6">💡 {item.a}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
