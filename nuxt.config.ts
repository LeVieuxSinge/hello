import { contentRoutes } from "./shared/data/routes";
import { destinations, guide, tools } from "./shared/data/studio";

export default defineNuxtConfig({
    modules: ["@nuxt/eslint", "@nuxt/image", "@nuxt/ui", "@vueuse/nuxt"],
    ssr: true,
    imports: { dirs: ["composables/*/index.ts"] },
    devtools: { enabled: true },
    app: {
        baseURL: process.env.NUXT_APP_BASE_URL ?? (process.env.NODE_ENV === "production" ? "/hello/" : "/"),
        head: {
            htmlAttrs: { lang: "en" },
            titleTemplate: "%s · Hello",
            meta: [{ name: "description", content: "Learn Mandarin at your own pace with Hello." }],
        },
    },
    css: ["~/assets/css/main.css"],
    colorMode: { preference: "light", fallback: "light", storageKey: "hello-theme" },
    ui: { eslint: { rules: { "no-unknown-classes": "warn" } } },
    compatibilityDate: "2026-11-15",
    nitro: {
        preset: "github-pages",
        prerender: { routes: contentRoutes, crawlLinks: false, failOnError: true },
    },
    vite: { ssr: { noExternal: [/[/\\]shared[/\\]/] } },
    eslint: { config: { stylistic: { indent: 4, semi: true, quotes: "double" } } },
    fonts: {
        providers: { google: false, googleicons: false, adobe: false, bunny: false, fontshare: false, fontsource: false },
        families: [
            { name: "Instrument Sans Variable", provider: "npm", weights: ["400 700"], preload: true },
            { name: "Lora Variable", provider: "npm", weights: ["400 700"] },
            { name: "Noto Sans SC", provider: "npm", weights: [500] },
            { name: "Noto Serif SC", provider: "npm", weights: [600] },
        ],
    },
    icon: {
        provider: "none",
        cssLayer: "base",
        clientBundle: {
            scan: true,
            icons: [...new Set([...destinations, ...guide, ...tools].map(item => item.icon.replace("i-lucide-", "lucide:")))],
        },
    },
});
