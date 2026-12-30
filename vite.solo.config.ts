import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const cloud = mode === "cloud";
  // Keep preview responses and the generated Cloudflare _headers file in sync.
  const headers = {
    "Content-Security-Policy": [
      "default-src 'none'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      cloud ? "connect-src 'self'" : "connect-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
      "frame-ancestors 'none'",
    ].join("; "),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };

  return {
    root: resolve(import.meta.dirname, "src/solo"),
    publicDir: false,
    build: {
      outDir: resolve(import.meta.dirname, cloud ? "dist-cloud" : "dist-solo"),
      emptyOutDir: true,
    },
    preview: { host: "127.0.0.1", port: 4176, strictPort: true, headers },
    plugins: [
      {
        name: "solo-static-headers",
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "_headers",
            source: [
              "/*",
              ...Object.entries(headers).map(
                ([key, value]) => `  ${key}: ${value}`,
              ),
              "",
            ].join("\n"),
          });
        },
      },
    ],
  };
});
