# Wusul website

Single-page site, English and Arabic (RTL). React 19, Vite, Motion, Lenis.

    npm install
    npm run dev
    npm run build    # output in dist/

Pushing to `main` deploys to GitHub Pages (`wusul.qa`).

## Changes from v1

- Single page instead of six
- Text revised in both languages; redundant text removed
- Arabic headlines lighter (same font, Amiri)
- FAQ removed (rewrite pending)
- Custom pointer removed
- Team section added (photos and roles pending)
- WhatsApp and email buttons instead of the form
- Demo plays by itself, no long scroll
- Demo shows a complete sale, no handover to a human
- More "Book a discovery call" buttons
- Privacy policy (draft) and privacy commitments added
- Language switches without a refresh; Arabic browsers start in Arabic
- `node_modules` no longer committed

## Prelaunch Checklist

- [ ] **Contact:** add the WhatsApp number and email
- [ ] **Team:** add 3 headshots and roles
- [ ] **FAQ:** write precise answers (pilot length, ownership)
- [ ] **Arabic font:** choose a replacement for Amiri
- [ ] **Font hosting:** serve fonts from the site, not Google (visitor privacy)
- [ ] **Arabic text:** get a Gulf Arabic proofread
- [ ] **Security commitments:** confirm all 6 are true
- [ ] **Privacy policy:** get a legal review, then remove the draft label and set the date
- [ ] **Security headers:** choose a host that supports them (GitHub Pages doesn't)

## Where to edit

| What | Where |
|---|---|
| All text, contact details, roles | `src/i18n.js` (same keys in both languages) |
| Headshots | `public/team/`, then `TEAM` in `src/i18n.js` |
| Fonts | `index.html` and `src/styles.css` |
| Security headers (Azure) | `staticwebapp.config.json` |

If you change the inline script in `index.html`, update its hash in `staticwebapp.config.json`.

## Recommendations

- **Proof:** add client results or a real demo recording
- **Search:** give each language its own URL
- **Analytics:** use a cookie-free tool
