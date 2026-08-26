# APXL Next.js

This directory is the standalone Next.js App Router version of the APXL website, prepared for Vercel.

## Local development

```bash
pnpm install
pnpm dev
```

## Production validation

```bash
pnpm build
pnpm start
```

## Vercel deployment

1. Push this directory to a new GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository, and leave the detected Next.js settings unchanged.
3. Add `apxl.co.uk` and `www.apxl.co.uk` in **Project Settings → Domains** after removing them from the current host.
4. Publish a preview first, test the routes and crawler endpoints, then promote the deployment to production.

The project deliberately uses Next.js server-rendered route metadata, `robots.ts`, and `sitemap.ts` to improve search-engine and AI-crawler discoverability.

