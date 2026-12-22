import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { EASE, useSite } from '../App.jsx';
import { Arrow, Chevron, Cta, Mark } from './ui.jsx';

const LINKS = ['services', 'demo', 'sectors', 'security', 'team'];
const MOBILE = ['demo', 'services', 'sectors', 'security', 'team', 'start'];

export default function Nav() {
  const { t, active, scrollToId, toggleLang, setSvcTab, menuOpen: open, setMenuOpen: setOpen } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(null);
  const [dd, setDd] = useState(false);
  const ddTimer = useRef();
  const { scrollY } = useScroll();

  // Hide on scroll down; show on scroll up or pointer at top.
  const acc = useRef(0);
  const hovering = useRef(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const d = y - (scrollY.getPrevious() ?? 0);
    setScrolled(y > 24);
    if (y < 120) { acc.current = 0; setHidden(false); return; }
    if (dd || open || hovering.current) return;
    acc.current = Math.sign(d) === Math.sign(acc.current) ? acc.current + d : d;
    if (acc.current > 8) setHidden(true);
    else if (acc.current < -60) setHidden(false);
  });
  const reveal = () => { hovering.current = true; setHidden(false); };
  const leave = () => { hovering.current = false; acc.current = 0; };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setDd(false); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); setDd(false); scrollToId(id); };
  const openDd = () => { clearTimeout(ddTimer.current); setDd(true); };
  const closeDd = () => { ddTimer.current = setTimeout(() => setDd(false), 160); };
  const pill = hover ?? active;

  return (
    <>
      <div className="nav-hot" onMouseEnter={reveal} aria-hidden="true" />
      <header className={`nav${scrolled || open ? ' scrolled' : ''}${hidden && !open ? ' hidden' : ''}`} onMouseEnter={reveal} onMouseLeave={leave} onFocusCapture={reveal} onBlurCapture={leave}>
        <div className="wrap nav-in">
          <a href="#" className="brand" onClick={go('')} aria-label={t.nav.home}>
            <Mark />
            <span>{t.dir === 'rtl' ? 'وصول' : 'wusul'}</span>
          </a>

          <nav aria-label="Main">
            <ul className="nav-links" onMouseLeave={() => setHover(null)}>
              {LINKS.map((r) => (
                <li key={r} className={r === 'services' ? `dd${dd ? ' open' : ''}` : undefined}
                  onMouseEnter={r === 'services' ? openDd : undefined} onMouseLeave={r === 'services' ? closeDd : undefined}>
                  <a href={'#' + r} className={`nav-link${active === r ? ' active' : ''}`} onClick={go(r)}
                    onMouseEnter={() => setHover(r)} onFocus={() => setHover(r)} onBlur={() => setHover(null)}
                    aria-current={active === r ? 'location' : undefined}
                    {...(r === 'services' ? { 'aria-haspopup': 'true', 'aria-expanded': dd,
                      onKeyDown: (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setDd(true); } } } : {})}>
                    {pill === r && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    {t.nav[r]}{r === 'services' && <Chevron />}
                  </a>
                  {r === 'services' && (
                    <AnimatePresence>
                      {dd && (
                        <motion.div className="dd-panel" role="menu"
                          initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.15 } }}
                          transition={{ duration: 0.35, ease: EASE }}>
                          {t.services.items.map((s) => (
                            <a key={s.id} href="#services" role="menuitem" className="dd-item"
                              onClick={(e) => { setSvcTab(s.id); go('services')(e); }}>
                              <b>{s.name}</b><span>{s.short}</span>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-right">
            <button className="lang" onClick={toggleLang} lang={t.dir === 'rtl' ? 'en' : 'ar'} aria-label={t.nav.lang}>{t.nav.langShort}</button>
            <Cta className="nav-cta" />
            <button className={`burger${open ? ' x' : ''}`} aria-label={open ? t.nav.close : t.nav.menu} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <i /><i />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="mobile" role="dialog" aria-modal="true" aria-label={t.nav.menu}
              initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] } }}
              transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}>
              <ul>
                {MOBILE.map((r, i) => (
                  <li key={r}>
                    <motion.a href={'#' + r} className={active === r ? 'active' : ''} onClick={go(r)}
                      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%', transition: { duration: 0.25 } }}
                      transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease: EASE }}>
                      {t.nav[r]}<Arrow size={20} />
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div className="mobile-foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }} exit={{ opacity: 0 }}>
                <button className="lang" onClick={toggleLang} lang={t.dir === 'rtl' ? 'en' : 'ar'}>{t.nav.lang}</button>
                <Cta onClick={() => setOpen(false)} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
