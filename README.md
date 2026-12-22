# Wusul website

Single-page site, English and Arabic (RTL). React 19, Vite, Motion, Lenis.

    npm install
    npm run dev
    npm run build    # output in dist/

Pushing to `main` deploys to GitHub Pages (`wusul.qa`).

## Before launch

- [ ] WhatsApp number and email: `CONTACT` in `src/i18n.js`
- [ ] Headshots: `public/team/`, then `TEAM` in `src/i18n.js`
- [ ] Team roles, both languages: `team.members` in `src/i18n.js`
- [ ] Confirm all 6 security commitments are true: `security.items` in `src/i18n.js`
- [ ] Legal review of the privacy policy, then remove the draft line and set the date: `privacy` in `src/i18n.js`
- [ ] Gulf Arabic proofread
- [ ] Security headers (see Notes)

## Changes from v1

- One page instead of six; repeated text removed
- New headline, revised copy in both languages
- Demo plays by itself and shows a full sale
- Contact form replaced by WhatsApp and email buttons
- Added team, privacy and security, and privacy policy
- "Book a discovery call" across the page
- Language switch keeps your place; Arabic browsers start in Arabic
- Custom cursor removed
- `node_modules` no longer committed

## Notes

- All copy is in `src/i18n.js`. Keep the same keys in both languages.
- No form, no tracking. Only the language choice is stored, in the browser.
- `staticwebapp.config.json` sets security headers on Azure only. GitHub Pages ignores it and can't set custom headers.
- If you edit the inline script in `index.html`, update its hash in `staticwebapp.config.json`.

## Ideas for later

- Replace Amiri (Arabic headline font)
- Host fonts locally instead of Google
- Separate URLs per language, for search engines
- Client results or a real demo recording
- Cookie-free analytics
