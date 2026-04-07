'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/program', label: 'Program' },
  { href: '/fasilitas', label: 'Fasilitas' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-white shadow flex-shrink-0">
            <Image src="/logo.png" alt="Logo Ponpes Assalam" width={48} height={48} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-bold text-lg leading-tight">Ponpes Assalam Kubar</p>
            <p className="text-green-100 text-xs">Kalimantan Timur</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                pathname === link.href
                  ? 'bg-white text-primary'
                  : 'hover:bg-white/20 text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/pendaftaran"
            className={`ml-1 px-5 py-2 rounded-full font-bold text-sm transition shadow ${
              pathname === '/pendaftaran'
                ? 'bg-yellow-500 text-gray-900'
                : 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'
            }`}
          >
            Pendaftaran
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/20 transition"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-800 px-4 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition ${
                pathname === link.href
                  ? 'bg-white text-primary'
                  : 'hover:bg-white/20 text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/pendaftaran"
            onClick={() => setMenuOpen(false)}
            className="block text-center bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-5 py-3 rounded-full font-bold text-sm transition mt-2"
          >
            Daftar Sekarang
          </Link>
        </div>
      )}
    </header>
  );
}
