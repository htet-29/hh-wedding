import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Fully static export — no server runtime, API routes, or Server Actions.
 * GitHub Pages serves the generated `out/` directory as plain static assets.
 * Photos are pre-optimised by `npm run optimize:images`, so the built-in
 * (server-side) image optimiser is disabled.
 *
 * `NEXT_PUBLIC_BASE_PATH` is supplied by the deploy workflow (e.g.
 * "/wedding-website" for a project site). Leave it unset for local dev,
 * a `<user>.github.io` repo, or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: rootDir,
  },
};

export default nextConfig;
