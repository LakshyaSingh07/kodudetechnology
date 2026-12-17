import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { execSync } from "child_process";
import { componentTagger } from "lovable-tagger";

/**
 * After the client build finishes, build the SSR bundle and prerender every route
 * to static HTML. Lives in the Vite config so it runs whatever build command the
 * host uses (`vite build`, `npm run build`, ...). Set SKIP_PRERENDER=1 to disable.
 */
const prerender = (): Plugin => {
  let isSsrBuild = false;
  return {
    name: "kodude-prerender",
    apply: "build",
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
    },
    closeBundle: {
      sequential: true,
      handler() {
        if (isSsrBuild || process.env.SKIP_PRERENDER) return;
        const run = (cmd: string) => execSync(cmd, { stdio: "inherit", cwd: __dirname });
        run("npx vite build --ssr src/entry-server.tsx --outDir dist-ssr");
        run("node scripts/prerender.mjs");
      },
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), prerender()].filter(Boolean),
  ssr: {
    // CommonJS packages without proper ESM named exports must be bundled for the prerender step
    noExternal: ["react-helmet-async", "@formspree/react"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes("node_modules")) {
            if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return "react";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("@radix-ui")) return "radix";
          }
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
