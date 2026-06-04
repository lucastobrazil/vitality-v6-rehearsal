import type { NextConfig } from "next"

// Static export for GitHub Pages. `output: 'export'` builds the demo site
// to ./out/ as plain HTML/JS — no server runtime. The /public/r/*.json
// registry files are copied into ./out/r/ at the same time, so consumers
// can `npx shadcn add <pages-url>/r/<name>.json` against the deployed site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // basePath / assetPrefix are set by the GH Actions deploy step via
  // process.env.NEXT_PUBLIC_REGISTRY_URL (see .github/workflows/deploy.yml).
}

export default nextConfig
