# Amit Kumar Kesharwani Portfolio

A futuristic 3D portfolio built with Next.js App Router, React Three Fiber, Tailwind CSS, GSAP, and a Markdown-powered C++ blog.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build for Netlify

```bash
npm run build
```

The static export is generated in `out/`.

## Content locations

- Portfolio app: `app/` and `components/`
- Blog posts: `content/blog/*.md`
- Static assets: `public/`

## Deployment notes

- `next.config.js` uses `output: "export"`
- `netlify.toml` publishes `out`
- `public/_redirects` supports SPA-style fallback on Netlify
