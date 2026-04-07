import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-white shadow-lg flex-shrink-0">
                <Image src="/logo.png" alt="Logo Ponpes Assalam" width={56} height={56} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-bold text-xl">Ponpes Assalam Kubar</h4>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تَنْصُرُوا اللَّهَ يَنْصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ
            </p>
            <p className="text-gray-500 leading-relaxed text-sm italic mt-1">
              "Wahai orang-orang yang beriman! Jika kamu menolong (agama) Allah, niscaya Dia akan menolongmu dan meneguhkan kedudukanmu."
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-green-400">Navigasi</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              {[
                { href: '/', label: 'Beranda' },
                { href: '/program', label: 'Program' },
                { href: '/fasilitas', label: 'Fasilitas' },
                { href: '/pendaftaran', label: 'Pendaftaran' },
                { href: '/kontak', label: 'Kontak' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-green-400 transition">
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-green-400">Hubungi Kami</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <span>📍</span><span>Simpang Raya, Kec. Barong Tongkok, Kabupaten Kutai Barat, Kalimantan Timur</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span><span>+62 857-5137-9112</span>
              </li>
              <li className="flex items-start gap-2">
                <span>💬</span><span>WhatsApp: +62 857-5137-9112</span>
              </li>
              <li className="flex items-start gap-2">
                <span>⏰</span><span>Senin–Jumat: 08.00–16.00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 Pondok Pesantren Assalam Kutai Barat. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-1">Investasi terbaik adalah investasi untuk akhirat 🤲</p>
        </div>
      </div>
    </footer>
  );
}
