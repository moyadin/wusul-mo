import { useSite } from '../App.jsx';
import { CameraIcon, Cta, Head, Reveal } from '../components/ui.jsx';
import { TEAM } from '../i18n.js';

/* Placeholder until a photo is set in TEAM. */
export default function Team() {
  const { t } = useSite();
  const p = t.team;
  return (
    <section id="team" className="pad">
      <div className="wrap">
        <Head title={p.title} lead={p.lead} />
        <div className="team">
          {TEAM.map((m, i) => {
            const who = p.members[i];
            return (
              <Reveal key={m.id} delay={0.08 * i} as="article" className="person">
                <div className="shot">
                  {m.photo ? <img src={m.photo} alt={who.name} loading="lazy" /> : (
                    <div className="shot-ph" aria-hidden="true">
                      <span className="shot-i">{who.name.charAt(0)}</span>
                      <span className="shot-l"><CameraIcon />{p.photoPending}</span>
                    </div>
                  )}
                </div>
                <h3>{who.name}</h3>
                <p className={who.role ? 'role' : 'role pending'}>{who.role || p.rolePending}</p>
              </Reveal>
            );
          })}
        </div>
        <div className="team-foot">
          <p className="note">{p.based}</p>
          <Cta />
        </div>
      </div>
    </section>
  );
}
