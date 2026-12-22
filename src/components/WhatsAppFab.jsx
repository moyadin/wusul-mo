import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSite, waLink } from '../App.jsx';
import { ChatIcon } from './ui.jsx';

/* Floating WhatsApp button. Shows after scrolling. */
export default function WhatsAppFab() {
  const { t, menuOpen, policyOpen } = useSite();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(scrollY > innerHeight * 0.35);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const show = past && !menuOpen && !policyOpen;
  return (
    <AnimatePresence>
      {show && (
        <motion.a key="fab" className="fab" href={waLink(t.start.waText)} target="_blank" rel="noopener noreferrer" aria-label={t.fabLabel}
          initial={{ opacity: 0, scale: 0.8, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85, y: 8, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }} whileTap={{ scale: 0.94 }}>
          <ChatIcon size={24} /><span>{t.fab}</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
