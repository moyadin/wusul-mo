import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { STRINGS, SECTIONS, CONTACT } from './i18n.js';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import PrivacyPolicy from './components/PrivacyPolicy.jsx';
import Hero from './sections/Hero.jsx';
import Statement from './sections/Statement.jsx';
import Demo from './sections/Demo.jsx';
import Services from './sections/Services.jsx';
import Sectors from './sections/Sectors.jsx';
import Security from './sections/Security.jsx';
import Team from './sections/Team.jsx';
import Start from './sections/Start.jsx';

export const EASE = [0.22, 1, 0.36, 1];
const Ctx = createContext(null);
export const useSite = () => useContext(Ctx);

const TITLES = { en: 'Wusul | Secure AI systems, Doha', ar: 'وصول | أنظمة ذكاء اصطناعي آمنة، الدوحة' };
const NAV_OFFSET = 72;

// Saved choice, else browser language. Keep in step with index.html.
const readLang = () => {
  try { const s = localStorage.getItem('wusul-lang'); if (s === 'ar' || s === 'en') return s; } catch {}
  const l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return /^ar\b/i.test(l) ? 'ar' : 'en';
};

export const waLink = (text) => `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
export const mailLink = (subject) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

export default function App() {
  const [lang, setLang] = useState(readLang);
  const [svcTab, setSvcTab] = useState('agents');
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const lenisRef = useRef(null);
  const keep = useRef(null);
  const reduce = useReducedMotion();
  const t = STRINGS[lang];

  // Smooth scrolling (off for reduced motion).
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.1, easing: (x) => 1 - Math.pow(1 - x, 4), touchMultiplier: 1.4 });
    lenisRef.current = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef.current = null; };
  }, [reduce]);

  const scrollToY = (y, immediate) => {
    if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate, force: true });
    else scrollTo({ top: y, behavior: immediate || reduce ? 'instant' : 'smooth' });
  };
  const scrollToId = (id, { immediate = false } = {}) => {
    const el = id && document.getElementById(id);
    const y = el ? el.getBoundingClientRect().top + scrollY - NAV_OFFSET : 0;
    scrollToY(Math.max(0, y), immediate);
    try { history.replaceState(null, '', el ? '#' + id : location.pathname + location.search); } catch {}
  };

  // Keep scroll position when switching language.
  const toggleLang = () => {
    let el = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight * 0.35, 320));
    if (!el?.closest('main')) el = null;
    keep.current = el ? { el, top: el.getBoundingClientRect().top } : null;
    setLang((l) => (l === 'en' ? 'ar' : 'en'));
  };

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;
    document.title = TITLES[lang];
    try { localStorage.setItem('wusul-lang', lang); } catch {}
    const k = keep.current;
    keep.current = null;
    if (!k) return;
    let expected = null;
    const settle = () => {
      if (!k.el.isConnected) return;
      if (expected !== null && Math.abs(scrollY - expected) > 2) return; // visitor has scrolled
      const delta = k.el.getBoundingClientRect().top - k.top;
      if (Math.abs(delta) > 1) {
        const y = scrollY + delta;
        scrollTo(0, y);
        lenisRef.current?.scrollTo(y, { immediate: true, force: true });
      }
      expected = scrollY;
    };
    settle();
    // Settle again once the new fonts load.
    document.fonts?.ready.then(() => requestAnimationFrame(settle));
    setTimeout(settle, 350);
  }, [lang]);

  // Highlight the section on screen in the nav.
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((e) => io.observe(e));
    const top = () => { if (scrollY < innerHeight * 0.5) setActive(null); };
    addEventListener('scroll', top, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', top); };
  }, []);

  // Open a linked section or the privacy policy on arrival.
  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'privacy-policy') setPolicyOpen(true);
    else if (SECTIONS.includes(h)) setTimeout(() => scrollToId(h, { immediate: true }), 120);
  }, []);

  // Pause smooth scrolling behind the menu and the policy.
  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    if (menuOpen || policyOpen) l.stop(); else l.start();
  }, [menuOpen, policyOpen]);

  const openPolicy = () => { setMenuOpen(false); setPolicyOpen(true); };

  const site = {
    t, lang, toggleLang, svcTab, setSvcTab, active, scrollToId, lenis: lenisRef,
    menuOpen, setMenuOpen, policyOpen, openPolicy, closePolicy: () => setPolicyOpen(false),
  };

  return (
    <Ctx.Provider value={site}>
      <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.7 }}>
        <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t.nav.skip}</a>
        <Nav />
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
          <Hero />
          <Statement />
          <Demo />
          <Services />
          <Sectors />
          <Security />
          <Team />
          <Start />
        </main>
        <Footer />
        <WhatsAppFab />
        <PrivacyPolicy />
      </MotionConfig>
    </Ctx.Provider>
  );
}
