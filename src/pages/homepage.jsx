import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const A = ({ href, ...p }) =>
  href?.startsWith('/') ? <Link to={href} {...p} /> : <a href={href} {...p} />;

const ROUTES = { home: '/', lostFound: '/lostfound', aspirasi: '/aspirasi' };

const Ic = ({ n, className = '', fill }) => (
  <span className={`material-symbols-outlined select-none ${className}`} style={fill ? { fontVariationSettings: "'FILL' 1" } : undefined}>{n}</span>
);

const esc = (c) => c.replace(/[:/]/g, '\\$&');
const DARK_CSS = [
  ['bg-white', 'background-color:#111827'],
  ['bg-white/60', 'background-color:rgba(17,24,39,.6)'],
  ['bg-slate-50/60', 'background-color:rgba(255,255,255,.04)'],
  ['bg-slate-100', 'background-color:rgba(255,255,255,.07)'],
  ['bg-slate-900/10', 'background-color:rgba(255,255,255,.1)'],
  ['text-slate-900', 'color:#f1f5f9'], ['text-slate-700', 'color:#cbd5e1'], ['text-slate-600', 'color:#b4c0d0'],
  ['text-slate-500', 'color:#94a3b8'], ['text-slate-400', 'color:#7c8aa0'], ['text-slate-300', 'color:#5b6b82'],
  ['border-slate-200', 'border-color:rgba(255,255,255,.1)'], ['border-slate-300', 'border-color:rgba(255,255,255,.16)'],
  ['border-slate-100', 'border-color:rgba(255,255,255,.07)'], ['border-emerald-200', 'border-color:rgba(52,211,153,.3)'],
  ['text-emerald-900', 'color:#a7f3d0'], ['text-emerald-800', 'color:#6ee7b7'], ['text-emerald-700', 'color:#34d399'],
  ['bg-emerald-50', 'background-color:rgba(16,185,129,.12)'], ['bg-emerald-100', 'background-color:rgba(16,185,129,.2)'],
  ['bg-red-50', 'background-color:rgba(239,68,68,.15)'], ['bg-red-100', 'background-color:rgba(239,68,68,.2)'],
  ['text-red-600', 'color:#f87171'], ['text-red-700', 'color:#fca5a5'],
  ['bg-blue-50', 'background-color:rgba(59,130,246,.16)'], ['text-blue-600', 'color:#60a5fa'], ['text-blue-700', 'color:#93c5fd'],
  ['bg-amber-50', 'background-color:rgba(245,158,11,.14)'], ['bg-amber-100', 'background-color:rgba(245,158,11,.2)'], ['text-amber-700', 'color:#fbbf24'],
  ['hover:bg-white', 'background-color:#172033', ':hover'],
  ['hover:bg-slate-100', 'background-color:rgba(255,255,255,.12)', ':hover'],
  ['hover:bg-slate-900/10', 'background-color:rgba(255,255,255,.14)', ':hover'],
  ['hover:bg-slate-900/20', 'background-color:rgba(255,255,255,.2)', ':hover'],
  ['hover:bg-amber-50/40', 'background-color:rgba(245,158,11,.1)', ':hover'],
  ['hover:bg-blue-50/40', 'background-color:rgba(59,130,246,.12)', ':hover'],
  ['hover:text-slate-900', 'color:#fff', ':hover'],
  ['hover:text-emerald-700', 'color:#6ee7b7', ':hover'],
  ['hover:border-slate-300', 'border-color:rgba(255,255,255,.22)', ':hover'],
].map(([c, css, ps = '']) => `.kd-dark .${esc(c)}${ps}{${css}!important}`).join('');

const CSS = `
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes bar{from{width:0}to{width:100%}}
@keyframes pulseRing{0%{transform:scale(.9);opacity:.6}100%{transform:scale(1.6);opacity:0}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes rip{from{transform:scale(0);opacity:.25}to{transform:scale(1);opacity:0}}
@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.45)}100%{transform:scale(1)}}
.reveal{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.reveal.in{opacity:1;transform:none}
.anim-bar{animation:bar 1.6s cubic-bezier(.4,0,.2,1) forwards}
.anim-up{animation:fadeUp .8s cubic-bezier(.22,1,.36,1) both}
.pop{animation:pop .4s cubic-bezier(.34,1.56,.64,1)}
.ripple{position:relative;overflow:hidden}
.rip{position:absolute;border-radius:9999px;background:currentColor;transform:scale(0);animation:rip .7s ease-out forwards;pointer-events:none}
.kd a,.kd button{cursor:pointer;-webkit-tap-highlight-color:transparent}
.kd :focus-visible{outline:2px solid #10b981;outline-offset:2px}
.kd:not(.kd-dark) .border.border-slate-200:not(input):not(select):not(textarea),.kd:not(.kd-dark) .kd-bd{border-width:2px}
.kd:not(.kd-dark) .border.border-slate-200:not(input):not(select):not(textarea):not(:hover){border-color:#cbd5e1}
.kd-switch,.kd-switch *{transition:none!important}
.page-bg{position:fixed;inset:0;z-index:-10;pointer-events:none;
 background:radial-gradient(640px circle at 12% calc(var(--p,0)*100%),rgba(16,185,129,.16),transparent 65%),
 radial-gradient(720px circle at 88% calc(100% - var(--p,0)*100%),rgba(59,130,246,.15),transparent 65%),
 linear-gradient(180deg,#fff 0%,#f8fafc 22%,#eef2f7 50%,#f8fafc 78%,#fff 100%);
 background-size:auto,auto,100% 300%;background-position:0 0,0 0,0 calc(var(--p,0)*100%)}
.kd-dark .page-bg{background:radial-gradient(640px circle at 12% calc(var(--p,0)*100%),rgba(16,185,129,.14),transparent 65%),
 radial-gradient(720px circle at 88% calc(100% - var(--p,0)*100%),rgba(59,130,246,.2),transparent 65%),
 linear-gradient(180deg,#0a0e14 0%,#0d1520 22%,#101c2c 50%,#0d1520 78%,#0a0e14 100%);
 background-size:auto,auto,100% 300%;background-position:0 0,0 0,0 calc(var(--p,0)*100%)}
.nav-glass{background:rgba(255,255,255,.28);-webkit-backdrop-filter:blur(10px) saturate(170%);backdrop-filter:blur(10px) saturate(170%);
 border:1px solid rgba(255,255,255,.6);box-shadow:0 8px 32px rgba(15,23,42,.12),inset 0 1px 0 rgba(255,255,255,.6);
 transition:background .4s,box-shadow .4s,max-width .6s cubic-bezier(.22,1,.36,1)}
.nav-glass.sc{background:rgba(255,255,255,.42);box-shadow:0 14px 40px rgba(15,23,42,.18),inset 0 1px 0 rgba(255,255,255,.6)}
.kd-dark .nav-glass{background:rgba(15,23,42,.35);border-color:rgba(255,255,255,.14);box-shadow:0 8px 32px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08)}
.kd-dark .nav-glass.sc{background:rgba(15,23,42,.55)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}
@media (min-width:768px){
 .hero-sec{padding-top:clamp(4.75rem,11svh,7rem)!important;padding-bottom:clamp(.75rem,3svh,2rem)!important}
 .hero-h1{font-size:clamp(1.65rem,5.4svh,3rem)!important;line-height:1.15!important}
 .hero-gap{margin-top:clamp(.5rem,2svh,1.5rem)!important}
 .hero-gap2{margin-top:clamp(.4rem,1.3svh,.75rem)!important}
}

${DARK_CSS}
.kd-dark{color:#f1f5f9!important}
.kd-dark .text-slate-900{color:#f1f5f9!important}
.kd-dark .text-slate-800{color:#e2e8f0!important}
.kd-dark .text-slate-700{color:#cbd5e1!important}
.kd-dark .text-slate-600{color:#b4c0d0!important}
.kd-dark .text-slate-500{color:#94a3b8!important}
.kd-dark .text-slate-400{color:#7c8aa0!important}
.kd-dark .text-slate-300{color:#5b6b82!important}
.kd-dark .bg-white{background-color:#111827!important}
.kd-dark .bg-white\\/60{background-color:rgba(17,24,39,.6)!important}
.kd-dark .bg-slate-50\\/60{background-color:rgba(255,255,255,.04)!important}
.kd-dark .bg-slate-100{background-color:rgba(255,255,255,.07)!important}
.kd-dark .border-slate-100{border-color:rgba(255,255,255,.07)!important}
.kd-dark .border-slate-200{border-color:rgba(255,255,255,.1)!important}
.kd-dark .border-slate-300{border-color:rgba(255,255,255,.16)!important}
.kd-dark input,.kd-dark textarea,.kd-dark select{color:#f1f5f9!important;background:#111827!important}
.kd-dark ::placeholder{color:#7c8aa0!important}
`;

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? 'in' : ''} ${className}`}>{children}</div>;
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString('id-ID')}{suffix}</span>;
}

function ThemeToggle({ dark, onToggle }) {
  const sw = 'absolute inset-0 grid place-items-center transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]';
  return (
    <button onClick={onToggle} aria-label={dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'} title={dark ? 'Mode terang' : 'Mode gelap'}
      className="ripple relative w-10 h-10 rounded-full bg-slate-900/10 text-slate-900 hover:bg-slate-900/20 hover:scale-110 hover:shadow-[0_0_0_4px_rgba(15,23,42,.12)] active:scale-90 transition-all duration-300">
      <span className={`${sw} ${dark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}><Ic n="light_mode" fill className="!text-[22px]" /></span>
      <span className={`${sw} ${dark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}><Ic n="dark_mode" fill className="!text-[22px]" /></span>
    </button>
  );
}

const NAV = [
  { label: 'Homepage', href: ROUTES.home, active: true },
  { label: 'Lost & Found', href: ROUTES.lostFound },
  { label: 'Aspirasi', href: ROUTES.aspirasi },
];

const LF_KEY = 'kampusmart-lostfound';
const AS_KEY = 'ks-aspirasi';
const AS_VOTE_KEY = 'ks-aspirasi-vote';
const QUOTA = 1000;
const CATS = ['Semua Kategori', 'Fasilitas & Sarpras', 'Akademik & Perkuliahan', 'Keamanan & Parkir', 'Layanan Digital & IT', 'Kesejahteraan & Finansial'];
const JENIS_ICON = { kartu: 'badge', kunci: 'key', elektronik: 'smartphone', laptop: 'laptop_mac', tas: 'backpack', pakaian: 'checkroom', buku: 'menu_book', botol: 'local_drink', lain: 'category' };
const STATUS = { voting: 'PENGUMPULAN SUARA', audiensi: 'TAHAP AUDIENSI', disetujui: 'DISETUJUI DEKANAT', selesai: 'SELESAI' };

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const readItems = () => load(LF_KEY, []).filter((i) => !/^s\d+$/.test(i.id));
const pctOf = (v) => Math.min(100, (v / QUOTA) * 100);
const fmtPct = (p) => (p === 0 || p >= 9.95 ? Math.round(p) : p.toFixed(1).replace('.', ','));
const ago = (t) => {
  const m = Math.floor((Date.now() - t) / 6e4);
  if (m < 1) return 'Baru saja';
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
};

const FAQ = [
  ['key', 'Bagaimana cara menemukan barang yang hilang?', 'Tunggu orang lain menemukan dan menguhubungi melalui WhatsApp atau cek secara berkala halaman penemuan barang'],
  ['shield', 'Apakah identitas saya aman saat mengirimkan aspirasi atau keluhan fasilitas?', 'ya, identitas kamu sangat aman. karena identitas dilindungi dan hanya menginput detail barang atau pesan yang disampaikan.'],
  ['auto_awesome', 'Berapa lama proses menemukan barang?', 'Tergantung seberapa cepat orang lain menemukan barang tersebut di lingkungan kampus dan menghubungi kamu.'],
  ['help', 'Apa yang harus dilakukan jika menemukan barang milik orang lain di kelas atau koridor?', 'Foto barang, buat laporan temuan, lalu serahkan ke Pos Satpam terdekat agar pemilik dapat menghubungi dengan aman.'],
  ['account_balance', 'Bagaimana alur aspirasi mahasiswa sampai ditindaklanjuti Dekanat dan Sarpras?', 'Aspirasi yang mencapai target dukungan dibahas oleh HIMA, diteruskan ke Dekanat dan Biro Sarpras, lalu statusnya dapat dipantau di timeline.'],
];

const cardBase = 'bg-white border border-slate-200 rounded-2xl shadow-[0_1px_3px_rgba(15,23,42,.04)] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_14px_24px_-6px_rgba(15,23,42,.14)] hover:-translate-y-1';
const ease = 'ease-[cubic-bezier(.22,1,.36,1)]';
/* posisi foto hero: 'center 0%' = bagian atas foto, 'center 100%' = bagian bawah. Geser angkanya kalau mau */
const HERO_POS = 'center 22%';

export default function Homepage() {
  const navigate = useNavigate();

  const rootRef = useRef(null);
  const toastRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [cat, setCat] = useState('Semua Kategori');
  const [items, setItems] = useState(readItems);
  const [asp, setAsp] = useState(() => load(AS_KEY, []));
  const [voted, setVoted] = useState(() => load(AS_VOTE_KEY, {}));
  const [faq, setFaq] = useState(null);
  const [toast, setToast] = useState({ m: '', show: false });
  const [switching, setSwitching] = useState(false);
  const [saran, setSaran] = useState({ nama: '', email: '', kategori: '', pesan: '' });
  const [saranErr, setSaranErr] = useState({});
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem('ks-theme'); if (s) return s === 'dark'; } catch (e) {}
    return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });

  const showToast = (m) => {
    setToast({ m, show: true });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2200);
  };
  const toggleTheme = () => {
    setSwitching(true);
    setDark((d) => !d);
    requestAnimationFrame(() => requestAnimationFrame(() => setSwitching(false)));
  };

  useEffect(() => {
    const add = (href, id) => {
      if (document.getElementById(id)) return;
      const l = document.createElement('link');
      l.id = id; l.rel = 'stylesheet'; l.href = href;
      document.head.appendChild(l);
    };
    add('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap', 'f-text');
    add('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0', 'f-icon');
    const t1 = setTimeout(() => setHide(true), 1900);
    const t2 = setTimeout(() => setLoading(false), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    try { localStorage.setItem('ks-theme', dark ? 'dark' : 'light'); } catch (e) {}
    document.body.style.backgroundColor = dark ? '#0a0e14' : '#ffffff';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        rootRef.current?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
        setScrolled(y > 12);
        setShowTop(y > 600);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('.ripple');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = Math.max(r.width, r.height) * 2;
      const sp = document.createElement('span');
      sp.className = 'rip';
      sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      el.appendChild(sp);
      setTimeout(() => sp.remove(), 700);
    };
    const onKey = (e) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => { document.body.style.overflow = loading || menu ? 'hidden' : ''; }, [loading, menu]);

  useEffect(() => { try { localStorage.setItem(AS_VOTE_KEY, JSON.stringify(voted)); } catch (e) {} }, [voted]);

  /* sinkron data (laporan, aspirasi, suara) saat berubah dari tab lain atau saat tab kembali aktif */
  useEffect(() => {
    const sync = (e) => {
      if (e && e.key && ![LF_KEY, AS_KEY, AS_VOTE_KEY].includes(e.key)) return;
      setItems(readItems());
      setAsp(load(AS_KEY, []));
      setVoted(load(AS_VOTE_KEY, {}));
    };
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => { window.removeEventListener('storage', sync); window.removeEventListener('focus', sync); };
  }, []);

  const score = (a) => a.votes + (voted[a.id] ? 1 : 0);
  const today = new Date().toDateString();
  const todayCount = items.filter((i) => new Date(i.createdAt).toDateString() === today).length;
  const aspToday = asp.filter((a) => new Date(a.at).toDateString() === today).length;
  const feed = [...items].sort((x, y) => y.createdAt - x.createdAt).slice(0, 3);
  const recentAsp = [...asp].sort((x, y) => y.at - x.at).slice(0, 3);
  const totalVotes = asp.reduce((n, a) => n + score(a), 0);
  const list = asp.filter((a) => cat === 'Semua Kategori' || a.cat === cat).sort((x, y) => score(y) - score(x)).slice(0, 6);
  const go = 'font-[Sora]';

  const setS = (k, v) => { setSaran((p) => ({ ...p, [k]: v })); setSaranErr((p) => ({ ...p, [k]: '' })); };
  const submitSaran = (e) => {
    e.preventDefault();
    const x = {};
    if (saran.nama.trim().length < 3) x.nama = 'Nama minimal 3 karakter';
    if (!/^\S+@\S+\.\S+$/.test(saran.email.trim())) x.email = 'Format email tidak valid';
    if (!saran.kategori) x.kategori = 'Pilih kategori saran';
    if (saran.pesan.trim().length < 15) x.pesan = 'Pesan minimal 15 karakter';
    setSaranErr(x);
    if (Object.keys(x).length) { window.alert('Form belum lengkap. Periksa kolom yang ditandai merah.'); return; }
    if (!window.confirm(`Kirim saran sebagai ${saran.nama.trim()}?`)) return;
    setSaran({ nama: '', email: '', kategori: '', pesan: '' });
    window.alert('Terima kasih! Saranmu sudah kami terima.');
    showToast('Saran berhasil dikirim');
  };

  const share = async (a) => {
    try {
      if (navigator.share) await navigator.share({ title: a.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); showToast('Tautan aspirasi disalin'); }
    } catch (e) {}
  };

  return (
    <div ref={rootRef} className={`kd ${dark ? 'kd-dark' : ''} ${switching ? 'kd-switch' : ''} isolate min-h-screen flex flex-col text-slate-900 antialiased font-['Inter'] selection:bg-emerald-200 selection:text-emerald-900`}>
      <style>{CSS}</style>
      <div className="page-bg" aria-hidden="true" />

      {loading && (
        <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 transition-opacity duration-500 ${hide ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="relative mb-6">
            <span className="absolute inset-0 rounded-3xl bg-emerald-300/40" style={{ animation: 'pulseRing 1.6s ease-out infinite' }} />
            <div className="relative w-20 h-20 rounded-3xl bg-white flex items-center justify-center shadow-2xl" style={{ animation: 'floaty 2s ease-in-out infinite' }}>
              <Ic n="radar" fill className="text-emerald-700 !text-[44px]" />
            </div>
          </div>
          <h1 className={`${go} text-3xl font-bold text-white tracking-tight`}>KampuSmart</h1>
          <p className="text-emerald-100/80 text-sm mt-1.5">Satu portal kampus terintegrasi</p>
          <div className="mt-8 w-48 h-1.5 rounded-full bg-white/20 overflow-hidden"><div className="h-full rounded-full bg-emerald-300 anim-bar" /></div>
        </div>
      )}

      <div className="fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
        <header className={`nav-glass ${scrolled ? 'sc' : ''} pointer-events-auto w-full rounded-full px-2.5 sm:px-3 py-2 flex items-center justify-between gap-3`} style={{ maxWidth: scrolled ? 860 : 1040 }}>
          <A href={ROUTES.home} className="flex items-center gap-2.5 group pl-1 rounded-full">
            <img src="/unpam.jpg" alt="Logo Unpam" className="w-9 h-9 rounded-full bg-white object-contain shadow-sm group-hover:scale-110 group-hover:rotate-6 group-active:scale-95 transition-transform duration-300" />
            <span className={`${go} text-lg sm:text-xl font-bold text-slate-900 tracking-tight`}>KampuSmart</span>
          </A>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            {NAV.map((l) => (
              <A key={l.label} href={l.href} className={`px-4 py-2 rounded-full font-medium transition-all duration-300 active:scale-95 ${l.active ? 'bg-slate-900/10 text-slate-900 font-semibold' : 'text-slate-900 hover:bg-slate-900/10 hover:-translate-y-px'}`}>{l.label}</A>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <button aria-label="Buka menu" onClick={() => setMenu(true)} className="ripple md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-900/10 active:scale-90 transition-all">
              <Ic n="menu" className="!text-[24px]" />
            </button>
          </div>
        </header>
      </div>

      <div className={`fixed inset-0 z-[60] md:hidden transition-[visibility] duration-500 ${menu ? 'visible' : 'invisible'}`}>
        <div onClick={() => setMenu(false)} className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500 ${menu ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute right-0 top-0 h-full w-72 max-w-[85%] bg-white p-5 shadow-2xl transition-transform duration-500 ${ease} ${menu ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between mb-6">
            <span className={`${go} font-bold text-slate-900 text-lg`}>Menu</span>
            <button aria-label="Tutup menu" onClick={() => setMenu(false)} className="p-2 rounded-full hover:bg-slate-100 hover:rotate-90 active:scale-90 transition-all duration-300"><Ic n="close" /></button>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV.map((l, i) => (
              <A key={l.label} href={l.href} onClick={() => setMenu(false)} style={{ transitionDelay: menu ? `${150 + i * 70}ms` : '0ms' }}
                className={`px-4 py-3 rounded-xl font-medium transition-all duration-500 ${ease} active:scale-[.97] ${menu ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'} ${l.active ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:pl-6'}`}>{l.label}</A>
            ))}
          </nav>
          <button onClick={toggleTheme} className="ripple mt-5 w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:border-slate-300 active:scale-[.98] transition-all">
            <span>{dark ? 'Mode Terang' : 'Mode Gelap'}</span><Ic n={dark ? 'light_mode' : 'dark_mode'} fill className="text-slate-700" />
          </button>
        </aside>
      </div>

      <main className="flex-1">
        <section className="hero-sec relative overflow-hidden min-h-[100svh] flex items-center pt-24 pb-6">
          <img src="/kampus.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: HERO_POS }} />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-slate-950/60" />
          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center text-center">
            <h1 className={`anim-up ${go} hero-h1 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] max-w-4xl text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]`} style={{ animationDelay: '.08s' }}>
              Satu Portal dan Satu Suara untuk perubahan nyata
            </h1>

            <div className="anim-up hero-gap w-full max-w-3xl mt-6 bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xl shadow-slate-900/10 text-left" style={{ animationDelay: '.18s' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0"><Ic n="explore" /></div>
                <h2 className="font-bold text-sm sm:text-base">Pusat Navigasi dan fitur sistem</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { href: ROUTES.lostFound, icon: 'manage_search', tile: 'bg-amber-600', ctaC: 'text-amber-700', hb: 'hover:border-amber-500', title: 'Direktori Lost & Found', cta: 'Buka Direktori', desc: 'Cek barang hilang dan yang ditemukan.', m2: `${todayCount} Kasus Hari Ini` },
                  { href: ROUTES.aspirasi, icon: 'campaign', tile: 'bg-blue-600', ctaC: 'text-blue-700', hb: 'hover:border-blue-500', title: 'Portal Aspirasi & Advokasi', cta: 'Suarakan Aspirasi', desc: 'Laporkan dan dukung laporan lain.', m2: `${asp.length} Aspirasi Aktif` },
                ].map((c) => (
                  <A key={c.title} href={c.href} className={`ripple group flex flex-col gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white ${c.hb} hover:shadow-xl hover:-translate-y-1 active:scale-[.98] transition-all duration-300`}>
                    <div className="flex items-center justify-between">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 ${c.tile}`}><Ic n={c.icon} fill /></div>
                      <span className={`text-[11px] font-bold flex items-center gap-1 ${c.ctaC}`}>{c.cta}<Ic n="arrow_forward" className="!text-[14px] group-hover:translate-x-1.5 transition-transform duration-300" /></span>
                    </div>
                    <div>
                      <h3 className={`${go} font-bold text-lg`}>{c.title}</h3>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{c.desc}</p>
                    </div>
                    <div className="flex justify-end text-[11px] font-semibold text-slate-500 mt-auto pt-1">{c.m2}</div>
                  </A>
                ))}
              </div>
            </div>

            <div className="anim-up hero-gap2 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl mt-3" style={{ animationDelay: '.28s' }}>
              {[
                { i: 'fmd_bad', c: 'bg-red-50 text-red-600', hb: 'hover:border-red-500', t: 'Lapor Kehilangan', d: 'Buat laporan dan tunggu orang menemukan', h: `${ROUTES.lostFound}?form=hilang` },
                { i: 'handshake', c: 'bg-emerald-100 text-emerald-800', hb: 'hover:border-emerald-500', t: 'Laporkan Temuan', d: 'Isi form dan tunggu pemilik menghubungi', h: `${ROUTES.lostFound}?form=temuan` },
                { i: 'rate_review', c: 'bg-blue-50 text-blue-600', hb: 'hover:border-blue-500', t: 'Tulis Aspirasi Baru', d: 'Kawal suara hingga audiensi', h: `${ROUTES.aspirasi}?form=baru` },
              ].map((q) => (
                <A key={q.t} href={q.h} className={`ripple group p-3.5 rounded-xl border border-slate-200 bg-white ${q.hb} hover:shadow-lg hover:-translate-y-1 active:scale-[.97] transition-all duration-300 flex items-center gap-3 text-left`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 ${q.c}`}><Ic n={q.i} fill className="!text-[20px]" /></div>
                  <div><h4 className="font-semibold text-sm">{q.t}</h4><p className="text-xs text-slate-500">{q.d}</p></div>
                </A>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white/60 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                </div>
                <h2 className={`${go} text-2xl md:text-3xl font-bold tracking-tight`}>Pusat Aktivitas Kampus Terkini</h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <Reveal>
                <div className={`${cardBase} p-5 sm:p-6 h-full flex flex-col`}>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-5">
                    <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center"><Ic n="inventory_2" className="!text-[20px]" /></div><h3 className="font-bold">Live Feed Pemulihan Barang</h3></div>
                    <span className="text-xs text-amber-700 font-semibold whitespace-nowrap">{todayCount} Kasus Hari Ini</span>
                  </div>
                  {feed.length ? (
                    <div className="space-y-3">
                      {feed.map((f) => {
                        const lost = f.type === 'hilang';
                        return (
                          <div key={f.id} className="group p-4 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 hover:translate-x-1 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-3.5 min-w-0">
                              {f.gambar
                                ? <img src={f.gambar} alt={f.nama} loading="lazy" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                                : <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 ${lost ? 'bg-red-50 text-red-600' : 'bg-emerald-100 text-emerald-800'}`}><Ic n={JENIS_ICON[f.jenis] || 'category'} /></div>}
                              <div className="min-w-0">
                                <span className={`text-[11px] font-bold ${lost ? 'text-red-600' : 'text-emerald-700'}`}>{lost ? 'DICARI' : 'DITEMUKAN'}</span>
                                <h4 className="text-sm font-semibold mt-1">{f.nama}</h4>
                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><Ic n="location_on" className="!text-[15px]" />{f.lokasi}</p>
                              </div>
                            </div>
                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                              <span className="text-xs text-slate-400">{ago(f.createdAt)}</span>
                              <A href={ROUTES.lostFound} className="text-xs text-amber-700 font-semibold hover:underline underline-offset-4 active:scale-95 transition">Lihat Detail</A>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center">
                      <p className="font-semibold text-sm">Belum ada laporan barang</p>
                      <A href={`${ROUTES.lostFound}?form=hilang`} className="inline-block mt-2 text-sm font-semibold text-amber-700 hover:underline underline-offset-4">Buat laporan pertama</A>
                    </div>
                  )}
                  <A href={ROUTES.lostFound} onClick={(e) => { e.preventDefault(); navigate(ROUTES.lostFound); }} className="group mt-auto pt-6 flex items-center justify-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline underline-offset-4 active:scale-95 transition">
                    Buka Seluruh Direktori Temuan Barang<Ic n="north_east" className="!text-[16px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </A>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className={`${cardBase} p-5 sm:p-6 h-full flex flex-col`}>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-5">
                    <div className="flex items-center gap-2.5"><div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Ic n="campaign" className="!text-[20px]" /></div><h3 className="font-bold">Aktivitas Aspirasi & Respons Kampus</h3></div>
                    <span className="hidden sm:inline text-xs text-blue-600 font-semibold whitespace-nowrap">{aspToday} Aspirasi Hari Ini</span>
                  </div>
                  {recentAsp.length ? (
                    <div className="space-y-3">
                      {recentAsp.map((r) => {
                        const sc = score(r);
                        const raw = pctOf(sc);
                        return (
                          <div key={r.id} className="p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 hover:translate-x-1 transition-all duration-300">
                            <div className="flex items-center justify-between gap-2 mb-2"><span className="text-[11px] font-bold text-blue-600">{STATUS[r.status] || STATUS.voting}</span><span className="text-xs text-slate-400">{ago(r.at)}</span></div>
                            <h4 className="text-sm font-semibold">{r.title}</h4>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">{r.desc}</p>
                            <div className="mt-3 flex items-center gap-3"><div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full bg-blue-600" style={{ width: `${sc > 0 ? Math.max(raw, 2) : 0}%`, transition: 'width .6s cubic-bezier(.22,1,.36,1)' }} /></div><span className="text-xs font-bold text-blue-600 whitespace-nowrap">{sc.toLocaleString('id-ID')} suara • {fmtPct(raw)}%</span></div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center">
                      <p className="font-semibold text-sm">Belum ada aspirasi</p>
                      <A href={`${ROUTES.aspirasi}?form=baru`} className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:underline underline-offset-4">Tulis aspirasi pertama</A>
                    </div>
                  )}
                  <A href={ROUTES.aspirasi} className="group mt-auto pt-6 flex items-center justify-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline underline-offset-4 active:scale-95 transition">
                    Buka Seluruh Aspirasi Terbuka<Ic n="north_east" className="!text-[16px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </A>
                </div>
              </Reveal>
            </div>

          </div>
        </section>
        
        <section className="py-12 md:py-16 bg-white/60 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <h2 className={`${go} text-2xl md:text-3xl font-bold tracking-tight mt-1`}>Bagaimana cara kerja KampuSmart</h2>
              <p className="text-sm text-slate-500 mt-2">Hubungkan laporanmu dengan sistem satpam kampus.</p>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                ['01', 'Buat Laporan dalam 2 Menit', 'Cukup unggah foto barang, deskripsikan ciri khusus atau nomor registrasi, serta pilih estimasi waktu & lokasi terakhir barang terlihat.', 'cloud_upload', 'Cepat dan Mudah', 'text-amber-700'],
                ['02', 'Tunggu orang menghubungi mu', 'apapun yang kamu laporkan, silahkan tunggu hingga pemilik atau penemu menghubungi mu', 'auto_awesome', 'Pantau Pesan WhatsApp', 'text-emerald-700'],
                ['03', 'Serah Terima Sesuai Kesepakatan kamu', 'Hubungi pemilik atau penemu melalui WhatsApp dan tentukan titik dan waktu temu untuk serah terima', 'verified_user', 'Prosedur Aman Selama di Lingkungan Kampus', 'text-blue-600'],
              ].map(([n, t, d, i, f, fc], k) => (
                <Reveal key={n} delay={k * 100}>
                  <div className={`${cardBase} group p-6 h-full flex flex-col`}>
                    <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold font-[Sora] mb-4 group-hover:bg-slate-800 group-hover:text-white group-hover:scale-110 transition-all duration-300">{n}</div>
                    <h3 className={`${go} font-bold text-lg`}>{t}</h3>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">{d}</p>
                    <div className={`mt-auto pt-5 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold ${fc}`}><Ic n={i} className="!text-[16px]" />{f}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-10 text-center">
                <h2 className={`${go} text-2xl md:text-3xl font-bold tracking-tight`}>Dampak Nyata & Akuntabilitas Terbuka</h2>
                <p className="text-sm text-slate-500 mt-2 max-w-xl mx-auto">Statistik agregat real-time seluruh aktivitas operasional perlindungan barang dan advokasi mahasiswa tahun akademik 2024/2025.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                  {[
                    ['inventory_2', items.length, '', 'Laporan Barang', 'Hilang dan ditemukan', 'text-amber-700', 'hover:border-amber-400'],
                    ['how_to_vote', asp.length, '', 'Aspirasi Terkirim', 'Dari mahasiswa', 'text-blue-600', 'hover:border-blue-400'],
                    ['verified', totalVotes, '', 'Total Dukungan', 'Suara pada semua aspirasi', 'text-emerald-800', 'hover:border-emerald-400'],
                  ].map(([i, n, s, l, sub, tc, hb]) => (
                    <div key={l} className={`group p-6 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white ${hb} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}>
                      <Ic n={i} fill className={`${tc} !text-[22px] group-hover:scale-125 transition-transform duration-300`} />
                      <div className={`${go} text-4xl sm:text-5xl font-extrabold mt-2 ${tc}`}><Counter to={n} suffix={s} /></div>
                      <div className="text-sm font-semibold mt-2">{l}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white/60 border-t border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-8">
            <Reveal className="text-center mb-8">
              <h2 className={`${go} text-2xl md:text-3xl font-bold tracking-tight mt-3`}>Pertanyaan yang Sering Diajukan (FAQ)</h2>
              <p className="text-sm text-slate-500 mt-2">Kumpulan panduan praktis dan jawaban resmi seputar penanganan barang hilang dan advokasi suara kampus.</p>
            </Reveal>
            <div className="space-y-3">
              {FAQ.map(([i, q, a], k) => {
                const open = faq === k;
                return (
                  <div key={q} className={`rounded-2xl border kd-bd bg-white transition-all duration-500 ${open ? 'border-slate-400 shadow-lg' : 'border-slate-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5'}`}>
                    <button onClick={() => setFaq(open ? null : k)} aria-expanded={open} className="ripple w-full flex items-center gap-3 p-4 sm:p-5 text-left rounded-2xl active:scale-[.99] transition-transform">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-500 ${open ? 'bg-slate-800 text-white rotate-[360deg]' : 'bg-slate-100 text-slate-700'}`}><Ic n={i} className="!text-[20px]" /></div>
                      <span className={`${go} flex-1 font-semibold text-sm sm:text-base`}>{q}</span>
                      <Ic n="expand_more" className={`text-slate-400 transition-transform duration-500 ${ease} ${open ? 'rotate-180 text-slate-900' : ''}`} />
                    </button>
                    <div className={`grid transition-all duration-500 ${ease} ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className={`px-5 pb-5 sm:pl-[4.25rem] text-sm text-slate-500 leading-relaxed transition-all duration-500 ${open ? 'opacity-100 translate-y-0 delay-100' : 'opacity-0 -translate-y-2'}`}>{a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 border-t border-slate-200">
          <div className="max-w-2xl mx-auto px-4 sm:px-8">
            <Reveal className="text-center mb-8">
              <h2 className={`${go} text-2xl md:text-3xl font-bold tracking-tight mt-3`}>Kirim Saran & Masukan</h2>
              <p className="text-sm text-slate-500 mt-2">Punya ide untuk meningkatkan KampuSmart? Sampaikan langsung kepada tim pengelola.</p>
            </Reveal>
            <form onSubmit={submitSaran} noValidate className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
              {[['nama', 'Nama', 'text', 'Nama lengkap'], ['email', 'Email', 'email', 'nama@kampus.ac.id']].map(([k, l, t, ph]) => (
                <div key={k}>
                  <label className="block text-sm font-semibold mb-1.5">{l}</label>
                  <input type={t} value={saran[k]} onChange={(e) => setS(k, e.target.value)} placeholder={ph} className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none
                    transition-all focus:ring-2 focus:ring-blue-500/30 ${saranErr[k] ? 'border-red-400' : 'border-slate-200 focus:border-blue-500'}`} />
                  {saranErr[k] && <p className="text-xs text-red-600 mt-1">{saranErr[k]}</p>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold mb-1.5">Kategori</label>
                <select value={saran.kategori} onChange={(e) => setS('kategori', e.target.value)} className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none bg-white 
                  cursor-pointer transition-all focus:ring-2 focus:ring-blue-500/30 ${saranErr.kategori ? 'border-red-400' : 'border-slate-200 focus:border-blue-500'}`}>
                  <option value="">Pilih kategori…</option>
                  <option>Fitur Aplikasi</option>
                  <option>Tampilan</option>
                  <option>Laporan Bug</option>
                  <option>Lainnya</option>
                </select>
                {saranErr.kategori && <p className="text-xs text-red-600 mt-1">{saranErr.kategori}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Pesan</label>
                <textarea rows={4} maxLength={500} value={saran.pesan} onChange={(e) => setS('pesan', e.target.value)} placeholder="Tulis saran atau masukanmu di sini…" className={`w-full px-4 py-2.5 
                  rounded-xl border text-sm outline-none resize-none transition-all focus:ring-2 focus:ring-blue-500/30 ${saranErr.pesan ? 'border-red-400' : 'border-slate-200 focus:border-blue-500'}`} />
                {saranErr.pesan && <p className="text-xs text-red-600 mt-1">{saranErr.pesan}</p>}
              </div>
              <button type="submit" className="ripple w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-600 
              hover:-translate-y-0.5 hover:shadow-lg active:scale-95 transition-all duration-300"><Ic n="send" className="!text-[18px]" />Kirim Saran</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-white/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-20 lg:pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center"><Ic n="radar" fill className="!text-[18px]" /></div><span className={`${go} font-bold text-slate-900 text-lg`}>KampuSmart</span></div>
            <p className="text-xs text-slate-500 mt-2 max-w-xs">©2026 KampuSmart Digital Ecosystem. Kolaborasi Resmi Mahasiswa & Biro Sarana Prasarana Unpam.</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
            {['Panduan Verifikasi AI', 'Etika Advokasi', 'Daftar Pos Keamanan', 'Kebijakan Privasi', 'Kontak Satpam & Dekanat'].map((t) => (
              <A key={t} href="#" className="hover:text-slate-900 hover:-translate-y-px underline-offset-4 hover:underline active:scale-95 transition-all duration-300">{t}</A>
            ))}
          </nav>
        </div>
      </footer>

      <button aria-label="Kembali ke atas" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-emerald-700 text-white shadow-md grid place-items-center hover:bg-emerald-600 transition-all duration-300 ${showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <Ic n="arrow_upward" className="!text-[22px]" />
      </button>

      <div role="status" aria-live="polite" className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] max-w-[90vw] px-5 py-3 rounded-full bg-slate-900 text-white text-sm font-medium shadow-2xl ring-1 ring-white/10 flex items-center gap-2 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${toast.show ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-90 pointer-events-none'}`}>
        <Ic n="check_circle" fill className="text-emerald-300 !text-[18px]" />{toast.m}
      </div>
    </div>
  );
}