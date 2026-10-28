import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined !text-[20px]">account_balance</span>
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
                KampuSmart
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Portal terpadu layanan keamanan barang dan saluran aspirasi mahasiswa. Mewujudkan lingkungan kampus yang aman, tanggap, dan partisipatif.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 text-xs font-semibold border border-emerald-200 dark:border-emerald-800/60">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Layanan Aktif Civitas Akademika
            </div>
          </div>

          {/* Posko Satpam & Serah Terima */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Titik Pos Keamanan
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined !text-[18px] text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                  shield
                </span>
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block">Pos Gerbang Utama</span>
                  <span className="text-xs text-slate-500">Pusat Penitipan & Berita Acara (24 Jam)</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined !text-[18px] text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                  location_on
                </span>
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block">Pos Selasar GKB Lt. 1</span>
                  <span className="text-xs text-slate-500">Lobby Gedung Kuliah Bersama</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined !text-[18px] text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                  local_parking
                </span>
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block">Pos Parkiran Motor FTI</span>
                  <span className="text-xs text-slate-500">Area Parkir Barat & Timur Kampus</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Layanan Utama */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Layanan Terpadu
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/lostfound" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  Pencarian Barang Hilang
                </Link>
              </li>
              <li>
                <Link to="/lostfound" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  Laporkan Barang Ditemukan
                </Link>
              </li>
              <li>
                <Link to="/aspirasi" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  Dukung Aspirasi Fasilitas & Sarpras
                </Link>
              </li>
              <li>
                <Link to="/aspirasi" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                  SOP Audiensi BEM & Biro Sarpras
                </Link>
              </li>
            </ul>
          </div>

          {/* Hotline & Kontak */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Bantuan & Hotline
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Untuk situasi darurat keamanan atau verifikasi barang berharga bernilai tinggi:
            </p>
            <div className="space-y-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                <span className="material-symbols-outlined !text-[16px] text-emerald-700 dark:text-emerald-400">
                  call
                </span>
                <span>Hotline Keamanan: (021) 7412-889</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                <span className="material-symbols-outlined !text-[16px] text-emerald-700 dark:text-emerald-400">
                  mail
                </span>
                <span>Advokasi: advokasi.bem@kampus.ac.id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 KampuSmart Digital Ecosystem. Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1">
            <span>Bebas Pungli • Keamanan Terverifikasi Pos Satpam Kampus</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
