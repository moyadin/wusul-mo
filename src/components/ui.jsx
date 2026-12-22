import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { MARK_W, MARK_C } from '../markpaths.js';
import { EASE, useSite } from '../App.jsx';

/* Icons: inline stroke SVG, inherit currentColor */
export const Arrow = ({ size = 16 }) => (
  <svg className="ar" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Chevron = () => (
  <svg className="chev" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
// Generic icon. Swap for the official WhatsApp glyph if wanted.
export const ChatIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3.5c-4.7 0-8.5 3.5-8.5 7.8 0 1.7.6 3.3 1.6 4.6L4 20.5l4.9-1.6c1 .4 2 .6 3.1.6 4.7 0 8.5-3.5 8.5-7.8S16.7 3.5 12 3.5z"
      stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="8.4" cy="11.4" r="1.1" fill="currentColor" /><circle cx="12" cy="11.4" r="1.1" fill="currentColor" /><circle cx="15.6" cy="11.4" r="1.1" fill="currentColor" />
  </svg>
);
export const MailIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const PauseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="1" fill="currentColor" /></svg>
);
export const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4c0 .5.5.8.9.5l6.3-4.2c.4-.3.4-.8 0-1L3.9 1.3c-.4-.3-.9 0-.9.5z" fill="currentColor" /></svg>
);
export const CameraIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="12" cy="13.2" r="3.2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/* Logo mark. `draw` animates the stroke. */
const CENTER = 'M1116 354 C 900 520 640 690 430 860 C 230 1020 90 1180 90 1420 C 90 1640 260 1790 470 1790 C 640 1790 735 1660 735 1530 C 735 1410 640 1340 545 1350 C 470 1360 430 1420 440 1470';
export function Mark({ draw = false, delay = 0, className, label, tone = '#F4F5F8' }) {
  const reduce = useReducedMotion();
  const animate = draw && !reduce;
  const id = useRef('m' + Math.random().toString(36).slice(2, 8)).current;
  return (
    <svg className={className} viewBox="0 20 1230 1850" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
      {animate && (
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1700" height="2300">
            <motion.path d={CENTER} fill="none" stroke="#fff" strokeWidth="300" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: delay + 0.3, ease: [0.65, 0, 0.35, 1] }} />
          </mask>
        </defs>
      )}
      <path fill={tone} fillRule="evenodd" d={MARK_W} mask={animate ? `url(#${id})` : undefined} />
      <motion.path fill="#FF6A3D" fillRule="evenodd" d={MARK_C}
        style={{ transformOrigin: '1110px 140px', transformBox: 'view-box' }}
        initial={animate ? { scale: 0, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay }} />
    </svg>
  );
}

/* Headline reveal, by line (Arabic letters join). */
export function SplitTitle({ lines, as: Tag = 'h2', className = '' }) {
  const M = motion[Tag] || motion.h2;
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const line = { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE } } };
  const arr = Array.isArray(lines) ? lines : [lines];
  return (
    <M className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-8% 0px' }}>
      {arr.map((l, i) => (
        <span className="line-mask" key={i}><motion.span variants={line}>{l}</motion.span></span>
      ))}
    </M>
  );
}

/* Fade and rise on entering the screen. */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div', ...rest }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }} transition={{ duration: 0.7, ease: EASE, delay }} {...rest}>
      {children}
    </M>
  );
}

/* Words light up on scroll. */
export function ScrollWords({ text, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}

/* `to` scrolls to a section; `href` opens a link. */
const tap = { whileTap: { scale: 0.96 }, transition: { type: 'spring', stiffness: 500, damping: 30 } };
export function Btn({ to, href, children, kind = 'primary', icon, external, onClick, type, className = '', ...rest }) {
  const { scrollToId } = useSite();
  const cls = `btn btn-${kind} ${className}`.trim();
  if (href) {
    return (
      <motion.a href={href} className={cls} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} {...tap} {...rest}>
        {icon}<span>{children}</span>
      </motion.a>
    );
  }
  if (to !== undefined) {
    return (
      <motion.a href={'#' + to} className={cls} {...tap} {...rest}
        onClick={(e) => { e.preventDefault(); onClick?.(); scrollToId(to); }}>
        <span>{children}</span><Arrow />
      </motion.a>
    );
  }
  return <motion.button type={type || 'button'} className={cls} onClick={onClick} {...tap} {...rest}>{children}</motion.button>;
}

/* Main CTA. */
export function Cta({ kind = 'primary', className, onClick }) {
  const { t } = useSite();
  return <Btn to="start" kind={kind} className={className} onClick={onClick}>{t.cta}</Btn>;
}

/* Section heading. */
export function Head({ eyebrow, title, lead, className = '' }) {
  return (
    <div className={`head ${className}`.trim()}>
      {eyebrow && <Reveal className="eyebrow" y={10}>{eyebrow}</Reveal>}
      <SplitTitle lines={[title]} className="display h-l" />
      {lead && <Reveal delay={0.1}><p className="lead">{lead}</p></Reveal>}
    </div>
  );
}
