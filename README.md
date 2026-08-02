# Easley Golf Lounge — Vercel package

This archive contains the production website configured as a standard Next.js project for Vercel.

## Deploy on Vercel

1. Extract the ZIP.
2. Upload the extracted `easley-golf-lounge` folder to a Git repository.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Vercel will detect Next.js automatically. Keep the default build settings and deploy.

The included `vercel.json` uses `pnpm install --frozen-lockfile` and `pnpm run build`. No environment variables or external database are required.

## Run locally

```bash
pnpm install
pnpm dev
```
