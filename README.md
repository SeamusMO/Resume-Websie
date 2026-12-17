# Seamus Moran-Olmsted — Portfolio

A personal portfolio and résumé website built with Next.js, React, TypeScript, and Tailwind CSS.

The site includes an introduction, about section, résumé, project gallery, and contact details. Most page content is maintained in `src/data/data.tsx`, while reusable UI lives in `src/components/`.

## Run locally

### Requirements

- Node.js 18.17 or newer
- Yarn Classic (1.x)

### Install and start

```bash
git clone https://github.com/SeamusMO/portfolioWebsite.git
cd portfolioWebsite
yarn install --frozen-lockfile
yarn dev
```

Open [http://localhost:3000](http://localhost:3000). The development server reloads when you save changes.

## Build

```bash
yarn build
```

This checks TypeScript and creates a production Next.js build.

## Update site content

- Edit the portfolio, résumé, skills, and contact information in `src/data/data.tsx`.
- Update or add image files under `src/images/` and adjust their imports in `src/data/data.tsx`.
- Static public files, such as the favicon, belong in `public/`.

## Deployment

GitHub Pages is the intended hosting target, but static export and a GitHub Actions deployment workflow still need to be configured. GitHub Pages serves static files and cannot run a Next.js server or API routes. The contact form currently has no message-delivery service connected.

## License

See [LICENSE](LICENSE).
