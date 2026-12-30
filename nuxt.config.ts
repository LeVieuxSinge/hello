import { contentRoutes } from "./shared/data/routes";
import { guide, navigation, tools } from "./shared/data/studio";

export default defineNuxtConfig({
    modules: ["@nuxt/eslint", "@nuxt/ui", "@vueuse/nuxt"],
    ssr: true,
    imports: { dirs: ["composables/*/index.ts"] },
    devtools: { enabled: false },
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
    ui: { fonts: false },
    compatibilityDate: "2026-11-15",
    nitro: {
        preset: "github-pages",
        prerender: { routes: contentRoutes, crawlLinks: false, failOnError: true },
    },
    vite: { ssr: { noExternal: [/[/\\]shared[/\\]/] } },
    eslint: { config: { stylistic: { indent: 4, semi: true, quotes: "double" } } },
    icon: {
        provider: "none",
        cssLayer: "base",
        clientBundle: {
            scan: true,
            icons: [...new Set([...navigation, ...guide, ...tools].map(item => item.icon.replace("i-lucide-", "lucide:")))],
        },
    },
});
