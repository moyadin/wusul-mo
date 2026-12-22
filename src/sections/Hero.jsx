import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { useSite } from '../App.jsx';
import { Btn, Cta, Mark } from '../components/ui.jsx';

/* The text shows at once; only the mark draws itself in. */
export default function Hero() {
  const { t, scrollToId } = useSite();
  const h = t.hero;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const markY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mx = useMotionValue(0.7), my = useMotionValue(0.4);
  const gx = useSpring(useTransform(mx, (v) => `${v * 100 - 35}vw`), { stiffness: 40, damping: 20 });
  const gy = useSpring(useTransform(my, (v) => `${v * 100 - 35}vh`), { stiffness: 40, damping: 20 });
  const onMove = (e) => { if (reduce) return; mx.set(e.clientX / innerWidth); my.set(e.clientY / innerHeight); };

  return (
    <section ref={ref} className="hero" onPointerMove={onMove}>
      <div className="glow-wrap" aria-hidden="true"><motion.div className="glow" style={{ left: gx, top: gy }} /></div>
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="display h-xl">{h.title.map((l, i) => <span className="line" key={i}>{l}</span>)}</h1>
          <p className="lead" style={{ marginTop: 28 }}>{h.lead}</p>
          <div className="btn-row" style={{ marginTop: 36 }}>
            <Cta />
            <Btn to="demo" kind="ghost">{h.secondary}</Btn>
          </div>
        </div>
        <motion.div className="hero-mark" style={{ y: markY, scale: markScale }}>
          <motion.div animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <Mark draw />
          </motion.div>
        </motion.div>
      </div>
      <motion.button className="scroll-cue" style={{ opacity: fade }} onClick={() => scrollToId('demo')}>
        <span>{h.scroll}</span><i />
      </motion.button>
    </section>
  );
}
