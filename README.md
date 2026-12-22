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
- FAQ removed; precise version still to do
- Custom pointer removed
- Team section added (photos and roles pending)
- WhatsApp and email buttons instead of the form
- Demo plays by itself, no long scroll
- Demo shows a complete sale, no handover to a human
- More "Book a discovery call" buttons
- Privacy policy (draft) and privacy commitments added
- Language switches without a refresh; Arabic browsers start in Arabic
- `node_modules` no longer committed

## Before launch and notes

- [ ] WhatsApp number and email: `CONTACT` in `src/i18n.js`
- [ ] Headshots: `public/team/`, then `TEAM` in `src/i18n.js`
- [ ] Team roles, both languages: `team.members` in `src/i18n.js`
- [ ] Confirm all 6 security commitments are true: `security.items` in `src/i18n.js`
- [ ] Legal review of the privacy policy, then remove the draft line and set the date: `privacy` in `src/i18n.js`
- [ ] FAQ with precise answers: pilot length, who owns what we build
- [ ] Gulf Arabic proofread
- [ ] Security headers: `staticwebapp.config.json` works on Azure only; GitHub Pages can't set them

- All copy is in `src/i18n.js`. Keep the same keys in both languages.
- No form, no tracking. Only the language choice is stored, in the browser.
- If you edit the inline script in `index.html`, update its hash in `staticwebapp.config.json`.

## Ideas for later

- Replace Amiri (Arabic headline font)
- Host fonts locally instead of Google
- Separate URLs per language, for search engines
- Client results or a real demo recording
- Cookie-free analytics
