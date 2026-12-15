# Pioneers International for Business Consulting — Website

Official website of **Pioneers International for Business Consulting** (رواد الفكر الدولية لاستشارات الأعمال), www.pioneersint.com.

- `app/frontend`: React 18, Vite, TypeScript and Tailwind; bilingual (English and Arabic with RTL)
- `app/backend`: FastAPI backend from the original platform

## Run locally
```bash
cd app/frontend
pnpm install
pnpm dev      # development server
pnpm build    # production build in dist/
```

## Hosting (cPanel)
- Every push to `main` runs `.github/workflows/build-deploy.yml`, which builds the site and publishes the ready files to the `deploy` branch (also downloadable as the `website-build` artifact of the run).
- On cPanel, **Git Version Control** has a clone of the `deploy` branch. A cron job (every 10 minutes) pulls new builds of `deploy` and copies `site/` into `public_html`, logging each deploy to `~/auto-deploy.log`. To deploy immediately: *Update from Remote* then *Deploy HEAD Commit* (see `.cpanel.yml`).
- `contact.php` emails the contact form to info@pioneersint.com and keeps a copy in `~/contact-submissions.csv` (outside `public_html`).
- After the SSL certificate is active, enable the HTTPS redirect lines in `public/.htaccess`.
