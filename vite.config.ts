import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Endereço do site: VITE_SITE_URL ou, na Vercel, o domínio de produção que ela informa sozinha. */
function siteMeta(env: Record<string, string>): Plugin {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (env.VITE_SITE_URL || (vercel ? `https://${vercel}` : "")).replace(/\/+$/, "");
  return {
    name: "site-meta",
    transformIndexHtml: (_html, ctx) => {
      if (!site) return [];
      const en = ctx.path.startsWith("/en/");
      const page = `${site}/${en ? "en/" : ""}`;
      return [
        { tag: "link", attrs: { rel: "canonical", href: page }, injectTo: "head" },
        { tag: "link", attrs: { rel: "alternate", hreflang: "pt-BR", href: `${site}/` }, injectTo: "head" },
        { tag: "link", attrs: { rel: "alternate", hreflang: "en", href: `${site}/en/` }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:url", content: page }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:image", content: `${site}/${en ? "og-en.png" : "og.png"}` }, injectTo: "head" },
      ];
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const env = { ...loadEnv(mode, process.cwd(), "VITE_"), ...(process.env as Record<string, string>) };
  if (command === "build" && !env.VITE_CONTACT_EMAIL) {
    throw new Error("Defina VITE_CONTACT_EMAIL (no .env ou na Vercel, em Settings > Environment Variables). Sem ela o site sai sem contato.");
  }
  return {
    plugins: [react(), siteMeta(env)],
    build: { rollupOptions: { input: ["index.html", "en/index.html"] } },
  };
});
