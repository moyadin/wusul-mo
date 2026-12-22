import { useSite } from '../App.jsx';
import { Cta, Reveal } from './ui.jsx';

export default function Footer() {
  const { t, scrollToId, toggleLang, openPolicy } = useSite();
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <p className="display h-s" style={{ maxWidth: '18em' }}>{t.footer.tagline}</p>
            <p className="note" style={{ marginTop: 16 }}>{t.footer.city}</p>
            <div style={{ marginTop: 28 }}><Cta /></div>
          </div>
          <ul>
            {['demo', 'services', 'sectors'].map((r) => <li key={r}><a href={'#' + r} onClick={go(r)}>{t.nav[r]}</a></li>)}
          </ul>
          <ul>
            {['security', 'team', 'start'].map((r) => <li key={r}><a href={'#' + r} onClick={go(r)}>{t.nav[r]}</a></li>)}
          </ul>
          <ul>
            <li><a href="#privacy-policy" onClick={(e) => { e.preventDefault(); openPolicy(); }}>{t.footer.privacy}</a></li>
            <li><button className="foot-btn" onClick={toggleLang} lang={t.dir === 'rtl' ? 'en' : 'ar'}>{t.nav.lang}</button></li>
            <li><a href="#" onClick={go('')}>{t.footer.top}</a></li>
          </ul>
        </div>
        <Reveal className="foot-word" y={40} aria-hidden="true">
          <span>wusul</span><span style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>وصول</span>
        </Reveal>
        <div className="foot-bot">
          <span>{t.legal}</span>
          <span>© {new Date().getFullYear()} · {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
