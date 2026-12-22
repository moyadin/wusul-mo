import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EASE, useSite } from '../App.jsx';
import { CONTACT } from '../i18n.js';

/* Privacy policy panel. */
export default function PrivacyPolicy() {
  const { t, policyOpen, closePolicy } = useSite();
  const p = t.privacy;
  const closeBtn = useRef(null);
  const back = useRef(null);
  const prevHash = useRef('');

  useEffect(() => {
    if (!policyOpen) return;
    back.current = document.activeElement;
    prevHash.current = location.hash === '#privacy-policy' ? '' : location.hash;
    try { history.replaceState(null, '', '#privacy-policy'); } catch {}
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const k = (e) => { if (e.key === 'Escape') closePolicy(); };
    addEventListener('keydown', k);
    return () => {
      removeEventListener('keydown', k);
      document.body.style.overflow = '';
      try { history.replaceState(null, '', prevHash.current || location.pathname + location.search); } catch {}
      back.current?.focus?.();
    };
  }, [policyOpen]);

  const fill = (s) => s.split('{email}').flatMap((part, i) => (i ? [<a key={i} className="link" href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>, part] : [part]));

  return createPortal(
    <AnimatePresence>
      {policyOpen && (
        <motion.div className="scrim" onClick={closePolicy} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
          <motion.div className="policy" role="dialog" aria-modal="true" aria-labelledby="pp-t" data-lenis-prevent=""
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: EASE }}>
            <div className="policy-head">
              <h2 id="pp-t" className="display h-m">{p.title}</h2>
              <button ref={closeBtn} className="policy-x" onClick={closePolicy} aria-label={p.close}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>
            <p className="policy-draft">{p.draft}</p>
            <p className="note">{p.updated}</p>
            {p.sections.map((s) => (
              <section key={s.h}>
                <h3>{s.h}</h3>
                {s.p.map((x, i) => <p key={i}>{fill(x)}</p>)}
              </section>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
