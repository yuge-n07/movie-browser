import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // Relative base so the built assets resolve correctly whether hosted at
  // a domain root (Cloudflare Pages) or a subpath (GitHub Pages serves
  // from username.github.io/repo-name/).
  base: "./",
  server: {
    host: true,
    port: 5173,
    // Needed for testing through rotating tunnel domains (cloudflared,
    // localhost.run, serveo, etc). Fine for local dev/testing - restrict
    // this to a real allowlist before any public production deploy.
    allowedHosts: true,
  },
  preview: {
    // Same host/allowedHosts settings for `vite preview` (serves the
    // production build) - use this instead of `vite dev` when testing
    // through a tunnel, since dev mode's unbundled module requests are
    // too slow over a high-latency connection.
    host: true,
    port: 5173,
    allowedHosts: true,
  },
});
