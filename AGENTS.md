<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Hosting & Deployment

- **Site**: seyephone.com (speye-site)
- **Build command**: `npm run build` → produces static export in `out/`
- **Output**: `output: 'export'` in next.config.ts — pure static HTML/CSS/JS, no server runtime
- **Deploy method**: Upload the contents of the `out/` folder via **cPanel File Manager**
- **No middleware runs** on the live server (static host only) — all routing must be handled at build time via `generateStaticParams()` and root-level redirect pages
