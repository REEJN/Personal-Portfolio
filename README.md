# Jenree Dandan (`@REEJN`) — Personal Portfolio

Minimal, hiring-manager-ready engineering portfolio built with **React 19**, **Vite**, and vanilla CSS. All portfolio content — profile details, badges/certifications, featured projects, experience, technical skills, and contact endpoint — is configured from a single JSON file.

## Local Development

```bash
npm install
npm run dev
```

Build & lint:

```bash
npm run lint
npm run build
```

## Single-File Configuration (`src/data/portfolio.config.json`)

Edit [`src/data/portfolio.config.json`](./src/data/portfolio.config.json) to update any part of the site without modifying component code:

- **`profile`** — Headline, role, bio, location, availability, social links, resume filename, and Hero metrics.
- **`credentials`** — Drives the `74px` animated Badges & Certifications carousel below the Hero.
  - Set `image` (e.g. `"/badges/aws.png"`) to display a custom logo inside `public/badges/`, or leave it empty to use a built-in icon (`graduation`, `cpu`, `brain`, `code`, `cube`, `github`, `award`, `shield`, `cloud`).
  - Set `verifyUrl` to make the badge clickable.
- **`featuredProjects`** — Drives the Featured Projects showcase (single flagship split layout with 1 entry; auto-switches to a responsive 2-column grid when 2+ entries are present).
  - Place project images under `public/projects/` and reference them as `"/projects/<name>.png"`.
  - Set `difficulty.level` from `1` to `3` to light up the 3-bar difficulty meter.
  - Click any project card to smoothly expand its metrics, challenge/approach breakdown, technical highlights, full stack, and repository links.
- **`experience`** — Work experience and education timeline entries.
- **`skillCategories`** — Filterable technical stack categories and skills.
- **`contact`** — Email address, response SLA, and FormSubmit AJAX endpoint.

### Activating the Quick Message Form

The contact form sends messages via [FormSubmit](https://formsubmit.co/) (`https://formsubmit.co/ajax/Dandan.jenreet@gmail.com`) with client-side validation, spam honeypot protection, and a `mailto:` + copy-draft fallback.

After deploying, send **one test message** from the live site and click the one-time activation link FormSubmit emails to `Dandan.jenreet@gmail.com`. All subsequent submissions will arrive straight in your inbox.