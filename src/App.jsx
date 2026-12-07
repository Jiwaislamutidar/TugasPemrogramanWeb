import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/homepage";
import Aspirasi from "./pages/aspirasi";
import LostFound from "./pages/lostfound";

const SPLASH = {
  "/": { icon: "radar", text: "Satu portal kampus terintegrasi" },
  "/lostfound": { icon: "manage_search", text: "Direktori Lost & Found" },
  "/aspirasi": { icon: "campaign", text: "Portal Aspirasi dan Advokasi" },
};

const HIDE_MS = 1900;
const SPLASH_MS = 2400;

const isDark = () => {
  try {
    const s = localStorage.getItem("ks-theme");
    if (s) return s === "dark";
  } catch (e) {}
  return !!window.matchMedia?.("(prefers-color-scheme: dark)").matches;
};

const SPLASH_CSS = `
@keyframes ks-ring{0%{transform:scale(.9);opacity:.6}100%{transform:scale(1.6);opacity:0}}
@keyframes ks-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ks-bar{from{width:0}to{width:100%}}
@keyframes ks-in{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.ks-splash *{animation:none!important}}
`;

function Splash({ cfg, hide, instant }) {
  const c = isDark() ? "2,6,12" : "15,23,42";

  return (
    <div
      className="ks-splash fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        backdropFilter: "blur(14px) saturate(1.1)",
        WebkitBackdropFilter: "blur(14px) saturate(1.1)",
        background: `radial-gradient(ellipse at center, rgba(${c},.62) 0%, rgba(${c},.42) 55%, rgba(${c},.26) 100%)`,
        opacity: hide ? 0 : 1,
        pointerEvents: hide ? "none" : "auto",
        transition: "opacity .5s ease",
        animation: instant ? "none" : "ks-in .35s ease-out",
      }}
    >
      <style>{SPLASH_CSS}</style>

      <div className="relative mb-6">
        <span
          className="absolute inset-0 rounded-3xl bg-emerald-300/40"
          style={{ animation: "ks-ring 1.6s ease-out infinite" }}
        />
        <div
          className="relative w-20 h-20 rounded-3xl bg-white flex items-center justify-center shadow-2xl"
          style={{ animation: "ks-float 2s ease-in-out infinite" }}
        >
          <span
            className="material-symbols-outlined select-none text-emerald-700 !text-[44px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {cfg.icon}
          </span>
        </div>
      </div>

      <h1 className="font-[Sora] text-3xl font-bold text-white tracking-tight [text-shadow:0_2px_12px_rgba(0,0,0,.45)]">
        KampuSmart
      </h1>
      <p className="text-white/85 text-sm mt-1.5 [text-shadow:0_1px_8px_rgba(0,0,0,.4)]">
        {cfg.text}
      </p>

      <div className="mt-8 w-48 h-1.5 rounded-full bg-white/25 overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-300"
          style={{ animation: "ks-bar 1.6s cubic-bezier(.4,0,.2,1) forwards" }}
        />
      </div>
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [splash, setSplash] = useState(() =>
    SPLASH[location.pathname]
      ? { path: location.pathname, hide: false, instant: true }
      : null
  );
  const timers = useRef([]);

  useEffect(() => {
    if (!splash) return undefined;

    timers.current = [
      setTimeout(() => {
        setSplash((s) => (s ? { ...s, hide: true } : s));
      }, HIDE_MS),
      setTimeout(() => {
        setSplash(null);
      }, SPLASH_MS),
    ];

    return () => timers.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (location.key === shown.key) return;

    timers.current.forEach(clearTimeout);

    if (location.pathname === shown.pathname || !SPLASH[location.pathname]) {
      setShown(location);
      setSplash(null);
      return;
    }

    setSplash({ path: location.pathname, hide: false, instant: false });

    timers.current = [
      setTimeout(() => {
        setSplash((s) => (s ? { ...s, hide: true } : s));
      }, HIDE_MS),
      setTimeout(() => {
        setShown(location);
        setSplash(null);
      }, SPLASH_MS),
    ];
  }, [location, shown.key, shown.pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [shown.pathname]);

  useEffect(() => {
    document.body.style.overflow = splash ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [splash]);

  return (
    <>
      <Routes location={shown}>
        <Route path="/" element={<Home />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/lostfound" element={<LostFound />} />
      </Routes>

      {splash && (
        <Splash
          cfg={SPLASH[splash.path]}
          hide={splash.hide}
          instant={splash.instant}
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
