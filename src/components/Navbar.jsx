import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const { dark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Beranda', href: '/', icon: 'home' },
    { label: 'Lost & Found', href: '/lostfound', icon: 'manage_search' },
    { label: 'Aspirasi Kampus', href: '/aspirasi', icon: 'campaign' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-sm'
            : 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl py-1 px-1.5"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-700 dark:bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined !text-[22px]">account_balance</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight leading-none group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                KampuSmart
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                Portal Terpadu Mahasiswa
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-emerald-800 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700/60'
                  }`}
                >
                  <span className="material-symbols-outlined !text-[18px]">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Profile & Theme Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              title={dark ? 'Mode terang' : 'Mode gelap'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined !text-[20px]">
                {dark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Student Profile Pill */}
            <div className="hidden sm:flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full border border-slate-200/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <div className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">
                MR
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  M. Rayhan S.
                </span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-0.5">
                  <span className="material-symbols-outlined !text-[12px]">verified</span>
                  Mahasiswa Aktif
                </span>
              </div>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined !text-[24px]">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-[visibility] duration-300 ${
          menuOpen ? 'visible' : 'invisible'
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white dark:bg-slate-900 p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out border-l border-slate-200 dark:border-slate-800 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
                  <span className="material-symbols-outlined !text-[18px]">account_balance</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">KampuSmart</span>
              </div>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setMenuOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="material-symbols-outlined !text-[20px]">close</span>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-2 mt-6">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="material-symbols-outlined !text-[20px] text-emerald-700 dark:text-emerald-400">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Info inside Drawer */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold text-sm flex items-center justify-center">
                  MR
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">M. Rayhan S.</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">NIM: 211011400xxx</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-700 text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="material-symbols-outlined !text-[16px]">verified</span>
                Mahasiswa Terverifikasi Kampus
              </div>
            </div>
          </div>

          {/* Theme switcher footer in drawer */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Mode Tampilan
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="material-symbols-outlined !text-[16px]">
                {dark ? 'light_mode' : 'dark_mode'}
              </span>
              <span>{dark ? 'Mode Terang' : 'Mode Gelap'}</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
