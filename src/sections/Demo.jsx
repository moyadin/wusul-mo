import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE, useSite } from '../App.jsx';
import { Cta, Head, Mark, PauseIcon, PlayIcon, Reveal } from '../components/ui.jsx';

/* Self-playing WhatsApp-style chat. */

// Delay before each message (ms).
const pace = (next, prev) => {
  if (!prev) return 600;
  if (next.k === 'me') return 2300;
  if (next.k === 'tool') return 700;
  if (prev.k === 'tool') return 1700;
  return 0;
};
const TYPING = 1500; // typing dots
const HOLD = 6000;   // pause before looping

export default function Demo() {
  const { t } = useSite();
  const d = t.demo;
  const c = d.chat;
  const msgs = c.msgs;
  const reduce = useReducedMotion();
  const ref = useRef(null); // plays while on screen
  const [n, setN] = useState(reduce ? msgs.length : 0);
  const [typing, setTyping] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.45 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (reduce) { setN(msgs.length); setTyping(false); } }, [reduce]);

  useEffect(() => {
    if (reduce || !playing || !inView) return;
    let id;
    if (n >= msgs.length) { id = setTimeout(() => setN(0), HOLD); return () => clearTimeout(id); }
    const next = msgs[n], prev = msgs[n - 1];
    const needsTyping = (next.k === 'bot' || next.k === 'cart') && prev?.k !== 'tool';
    if (needsTyping) {
      id = setTimeout(() => setTyping(true), 300);
      const id2 = setTimeout(() => { setTyping(false); setN(n + 1); }, 300 + TYPING);
      return () => { clearTimeout(id); clearTimeout(id2); };
    }
    id = setTimeout(() => setN(n + 1), pace(next, prev));
    return () => clearTimeout(id);
  }, [n, playing, inView, reduce]);

  const finished = n >= msgs.length;
  const step = n === 0 ? 0 : msgs[n - 1].s;
  // "Checking" chip shows only while latest.
  const shown = msgs.slice(0, n).map((m, i) => ({ ...m, i })).filter((m) => !(m.k === 'tool' && m.i < n - 1));

  return (
    <section id="demo" className="pad demo">
      <div className="wrap demo-grid">
        <Head eyebrow={d.eyebrow} title={d.title} className="demo-head" />
        <div className="demo-side">
          <ol className="steps">
            {d.steps.map((x, i) => {
              const state = finished || i < step ? 'done' : i === step ? 'now' : 'next';
              return (
                <li key={i} className={`step ${state}`} aria-current={state === 'now' && !finished ? 'step' : undefined}>
                  <span className="step-n">{i + 1}</span>
                  <div>
                    <h3>{x.t}</h3>
                    <p>{x.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <AnimatePresence>
            {finished && (
              <motion.p className="demo-done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M5.5 9.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {d.done}
              </motion.p>
            )}
          </AnimatePresence>
          <div className="demo-foot">
            <Cta />
            {!reduce && (
              <button className="demo-toggle" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
                {playing ? <PauseIcon /> : <PlayIcon />}<span>{playing ? d.pause : d.play}</span>
              </button>
            )}
          </div>
          <p className="note" style={{ marginTop: 18 }}>{d.note}</p>
        </div>

        <Reveal className="phone" y={40}>
          <div className="screen" ref={ref}>
            <div className="chat-head">
              <div className="chat-av"><Mark /></div>
              <div><b>{c.title}</b><span>{typing ? c.typing + '…' : c.status}</span></div>
            </div>
            <div className="chat-body" aria-live="polite">
              <AnimatePresence initial={false}>
                {shown.map((m) => <Bubble key={m.i} m={m} cart={c.cart} />)}
                {typing && (
                  <motion.div key="typing" className="bub bot dots" layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    <i /><i /><i />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const enter = { initial: { opacity: 0, y: 14, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, transition: { duration: 0.25 } }, transition: { duration: 0.45, ease: EASE } };

function Bubble({ m, cart }) {
  if (m.k === 'tool') return <motion.div className="tool" layout {...enter}><i />{m.text}</motion.div>;
  if (m.k === 'cart') {
    return (
      <motion.div className="bub bot" layout {...enter}>
        <p>{m.text}</p>
        <div className="cart">
          <span className="cart-img" aria-hidden="true" />
          <span className="cart-info"><b>{cart.item}</b><small>{cart.variant}</small><em>{cart.price}</em></span>
          <span className="cart-btn">{cart.button}</span>
        </div>
      </motion.div>
    );
  }
  return <motion.div className={`bub ${m.k === 'me' ? 'me' : 'bot'}`} layout {...enter}>{m.text}</motion.div>;
}
