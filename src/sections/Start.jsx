import { useSite, waLink, mailLink } from '../App.jsx';
import { Btn, ChatIcon, Head, MailIcon, Reveal } from '../components/ui.jsx';
import { CONTACT } from '../i18n.js';

/* Four steps, then contact. */
export default function Start() {
  const { t, openPolicy } = useSite();
  const p = t.start;
  return (
    <section id="start" className="pad start">
      <div className="wrap">
        <Head eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
        <ol className="how">
          {p.steps.map((s, i) => (
            <Reveal as="li" key={i} delay={0.06 * i} className="how-step">
              <span className="how-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <p className="how-o"><span>{p.youGet}: </span>{s.o}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="contact-panel" y={40}>
          <div>
            <h2 className="display h-l">{p.contactTitle}</h2>
            <p className="lead" style={{ marginTop: 20 }}>{p.contactLead}</p>
          </div>
          <div className="contact-btns">
            <div>
              <Btn href={waLink(p.waText)} external kind="wa" icon={<ChatIcon />}>{p.whatsapp}</Btn>
              <p className="contact-v" dir="ltr">{CONTACT.whatsapp}</p>
            </div>
            <div>
              <Btn href={mailLink(p.emailSubject)} kind="ghost" icon={<MailIcon />}>{p.email}</Btn>
              <p className="contact-v" dir="ltr">{CONTACT.email}</p>
            </div>
          </div>
          <p className="note contact-note">{p.privacyNote} <button className="link" onClick={openPolicy}>{p.privacyLink}</button></p>
        </Reveal>
      </div>
    </section>
  );
}
