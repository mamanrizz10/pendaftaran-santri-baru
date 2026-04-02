'use client';

import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import Particles from '../components/Particles';

export default function PendaftaranPage() {
  const [formData, setFormData] = useState({
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    alamat: '',
    namaOrangTua: '',
    noTelepon: '',
    jenjang: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*PENDAFTARAN SANTRI BARU*\n*Ponpes Assalam Kubar*\n\n*Data Calon Santri:*\nNama Lengkap: ${formData.namaLengkap}\nTempat Lahir: ${formData.tempatLahir}\nTanggal Lahir: ${formData.tanggalLahir}\nJenis Kelamin: ${formData.jenisKelamin}\nAlamat: ${formData.alamat}\n\n*Data Orang Tua/Wali:*\nNama: ${formData.namaOrangTua}\nNo. Telepon: ${formData.noTelepon}\n\n*Jenjang Pendidikan:*\n${formData.jenjang === 'MTs' ? 'Madrasah Tsanawiyah (MTs)' : 'Madrasah Aliyah (MA)'}\n\nMohon informasi lebih lanjut. Terima kasih.`;
    window.open(`https://wa.me/6285751379112?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div>
      {/* Hero */}
      <section className="animated-gradient text-white py-20 relative overflow-hidden">
        <Particles />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold mb-5 text-sm animate-bounce">
            🎉 Pendaftaran GRATIS - Tanpa Biaya Administrasi!
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Formulir <span className="shimmer-text">Pendaftaran</span>
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Isi formulir di bawah ini dan data Anda akan langsung terkirim ke admin via WhatsApp
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-10 bg-white border-b">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { step: '1', label: 'Isi Formulir', icon: '📝' },
              { step: '2', label: 'Kirim via WA', icon: '💬' },
              { step: '3', label: 'Dihubungi Admin', icon: '✅' },
            ].map((s, i) => (
              <ScrollReveal key={i} delay={((i + 1) * 100) as 100 | 200 | 300}>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg animate-float-slow">
                    {s.icon}
                  </div>
                  <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-5 rounded-xl mb-6 flex gap-4 items-start shadow-lg">
              <div className="text-3xl animate-float">💬</div>
              <div>
                <p className="font-bold mb-1">Proses Cepat via WhatsApp!</p>
                <p className="text-green-50 text-sm">Setelah mengisi formulir, data Anda otomatis terkirim ke admin. Tim kami akan segera menghubungi Anda.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">👤 Nama Lengkap <span className="text-red-500">*</span></label>
                <input type="text" name="namaLengkap" required value={formData.namaLengkap} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Contoh: Ahmad Fauzi" />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">📍 Tempat Lahir <span className="text-red-500">*</span></label>
                  <input type="text" name="tempatLahir" required value={formData.tempatLahir} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                    placeholder="Contoh: Pontianak" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">📅 Tanggal Lahir <span className="text-red-500">*</span></label>
                  <input type="date" name="tanggalLahir" required value={formData.tanggalLahir} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition" />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">⚧ Jenis Kelamin <span className="text-red-500">*</span></label>
                <select name="jenisKelamin" required value={formData.jenisKelamin} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition">
                  <option value="">Pilih jenis kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">🏡 Alamat Lengkap <span className="text-red-500">*</span></label>
                <textarea name="alamat" required value={formData.alamat} onChange={handleChange} rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Contoh: Jl. Merdeka No. 123, Pontianak" />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">👨‍👩‍👦 Nama Orang Tua/Wali <span className="text-red-500">*</span></label>
                <input type="text" name="namaOrangTua" required value={formData.namaOrangTua} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Contoh: Bapak Ahmad" />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">📱 No. Telepon/WhatsApp <span className="text-red-500">*</span></label>
                <input type="tel" name="noTelepon" required value={formData.noTelepon} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                  placeholder="Contoh: 081234567890" />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">🎓 Jenjang Pendidikan <span className="text-red-500">*</span></label>
                <select name="jenjang" required value={formData.jenjang} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition">
                  <option value="">Pilih jenjang yang Anda inginkan</option>
                  <option value="MTs">Madrasah Tsanawiyah (MTs) - Setara SMP</option>
                  <option value="MA">Madrasah Aliyah (MA) - Setara SMA</option>
                </select>
              </div>

              <button type="submit"
                className="glow-btn w-full bg-primary hover:bg-green-700 text-white font-bold py-4 rounded-xl transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg">
                💬 Kirim via WhatsApp
              </button>
              <p className="text-center text-sm text-gray-500">Data akan dikirim melalui WhatsApp ke admin Ponpes Assalam</p>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
