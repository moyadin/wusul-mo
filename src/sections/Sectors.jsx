import { motion } from 'motion/react';
import { EASE, useSite } from '../App.jsx';
import { Cta, Head, Reveal } from '../components/ui.jsx';

function SectorArt({ id }) {
  if (id === 'ecommerce') {
    const bars = [38, 62, 48, 80, 56, 92, 70];
    return (
      <svg className="sector-art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="480" cy="40" r="170" fill="#FF6A3D" opacity=".07" />
        {bars.map((h, i) => (
          <motion.rect key={i} x={95 + i * 62} width="30" rx="15" fill={i === 5 ? '#FF6A3D' : '#262E4B'}
            initial={{ height: 0, y: 260 }} whileInView={{ height: h * 2.2, y: 260 - h * 2.2 }} viewport={{ once: true }}
            transition={{ delay: 0.08 * i, duration: 1, ease: EASE }} />
        ))}
        <line x1="70" y1="261" x2="530" y2="261" stroke="#262E4B" />
      </svg>
    );
  }
  return (
    <svg className="sector-art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="120" cy="40" r="170" fill="#F4F5F8" opacity=".03" />
      {[0, 1, 2].map((k) => (
        <motion.g key={k} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1 - k * 0.3, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 * k, duration: 0.9, ease: EASE }}>
          <rect x={220 - k * 30} y={40 + k * 20} width="190" height="240" rx="14" fill={k === 0 ? '#1A2350' : '#141C40'} stroke="#262E4B" />
          {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={246 - k * 30} y={74 + k * 20 + j * 28} width={[140, 112, 130, 96, 124, 84][j]} height="5" rx="2.5" fill="#9AA0B8" opacity=".35" />)}
        </motion.g>
      ))}
      <motion.circle cx="400" cy="232" r="30" fill="none" stroke="#FF6A3D" strokeWidth="1.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 1.2, ease: EASE }} />
      <circle cx="400" cy="232" r="5" fill="#FF6A3D" />
    </svg>
  );
}

export default function Sectors() {
  const { t } = useSite();
  const p = t.sectors;
  return (
    <section id="sectors" className="pad sectors-sec">
      <div className="wrap">
        <Head title={p.title} lead={p.lead} />
        <div className="sectors">
          {p.items.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} y={40} as="article" className="sector">
              <div className="sector-top"><SectorArt id={s.id} /></div>
              <div className="sector-copy">
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
                <p className="label" style={{ marginTop: 28 }}>{p.flows}</p>
                <ul className="flows">
                  {s.flows.map((f) => <li key={f.t}><b>{f.t}</b><span>{f.d}</span></li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="sec-cta"><Cta /></div>
      </div>
    </section>
  );
}
