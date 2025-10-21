import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sectionsData = {
  "Resume TLS": [
    "TLS Week 7",
    "Yohana Emmanuela Panjaitan",
    ""
  ],
  "BSO DTETI": [
    "1. SKI Al-Hanaan",
    "Mengelola dan merawat mushola DTETI serta mendakwahkan ajaran Islam. Kegiatannya meliputi hari besar keagamaan seperti Ramadhan dan yang lainnya.",
    "",
    "2. SKK DTETI",
    "Kegiatannya meliputi doa bersama, Paskah SKK, Natal, First Gathering.",
    "",
    "3. Magatrika",
    "Belajar banyak hal mengenai kelistrikan.",
    "Divisinya yang ada: Power System, Power Elektronik, Energy Conversion, PPSDM, Humas, DDD",
    "",
    "4. Night Login",
    "Organisasi berbasis teknologi di bidang komunikasi dan informasi. Wadah pengembangan diri di bidang IT."
  ],
  "Divisi KMTETI": [
    "Pengurus Harian: Sekretaris; Bendahara umum dan bendahara 1; Kerumahtanggaan 1 dan 2",
    "",
    "Sosmas: Berbagi; Mengabdi; Beramal; Binaan; Km Teti",
    "",
    "Informasi dan Komunikasi: Video; Desain grafis; Channel Km Teti; Pengurus SOSMED; Jurnalistik; Pengurus",
    "",
    "Workshop: Pengurus dan anggota; Pelatihan; Non-pelatihan; Internal Competition",
    "",
    "Mikat: Olahraga; Seni; Sutet",
    "",
    "Adkesma: Forwari; Aspirasi umum dan aspirasi akademis; Pekan konseling dan pencegahan kekerasan seksual; Kunjungan industri; Soskp; Bank materi; Rekrutmen Tutor; CRSP; Info lomba dan beasiswa; Media adkesma",
    "",
    "Humas: Capstone dan open house; Menjalin komunikasi dengan pihak lain; Konten KMTETI; Public Speaking Training; Kunjungan",
    "",
    "Electrik Preneur: Mencari dana dan belajar bisnis dari orang yg telah profesional",
    "",
    "Biro Pengembangan Organisasi: Oprec; TLS; Masterclass; LED & Makrab; Birthday Calendar; ETT & EAT; Staff of Three Months; Rapor KMTETI; Motivational Content"
  ]
};

export default function App(){
  const [active, setActive] = useState('Resume TLS');

  return (
    <div className="app">
      <header className="header">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Resume TLS Week 7 — <span className="name">Yohana Emmanuela Panjaitan</span>
        </motion.h1>
        <p className="tag">Interactive overview | click the sections below</p>
      </header>

      <nav className="nav">
        {Object.keys(sectionsData).map((k) => (
          <button
            key={k}
            className={`nav-btn ${active === k ? 'active' : ''}`}
            onClick={() => setActive(k)}
          >
            {k}
          </button>
        ))}
      </nav>

      <main className="content-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="card"
          >
            <h2>{active}</h2>
            <ul>
              {sectionsData[active].map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} — Generated for Yohana
      </footer>
    </div>
  );
}