# ToriiPay · landing

Static, SEO-friendly marketing page for ToriiPay. Next.js 14 with
`output: "export"`, Tailwind CSS, zero client-side JS beyond font loading.

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
```

Set `NEXT_PUBLIC_APP_URL` to the deployed `app` repo's URL before building,
so "Try the demo" points at the live dApp.

## Deployment

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### IPFS (static export)

```bash
npm run build          # writes static site to ./out
npx fleek deploy ./out # or `ipfs add -r ./out` + pin with your provider of choice
```

## Lighthouse ≥ 90

This page ships no client JS, no unused CSS (Tailwind purges unused
classes), self-hosts fonts via `next/font` (no external font requests), and
uses semantic headings + a single `<main>` landmark. Run
`npx lighthouse http://localhost:3000 --view` after `npm run build && npm
run start` to confirm before submitting.
