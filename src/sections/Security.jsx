import { useSite } from '../App.jsx';
import { Cta, Head, Reveal } from '../components/ui.jsx';

/* Commitments, on a light band. */
export default function Security() {
  const { t, openPolicy } = useSite();
  const p = t.security;
  return (
    <section id="security" className="pad light-band">
      <div className="wrap">
        <Head eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
        <div className="commit">
          {p.items.map((x, i) => (
            <Reveal key={i} delay={0.05 * i} className="commit-item">
              <span className="commit-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="law">
          <p>{p.law}</p>
          <button className="link" onClick={openPolicy}>{p.policyLink}</button>
        </Reveal>
        <div className="sec-cta"><Cta /></div>
      </div>
    </section>
  );
}
