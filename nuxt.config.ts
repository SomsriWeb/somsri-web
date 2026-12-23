import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineNuxtConfig } from 'nuxt/config';

const GTAG_ID = 'GTM-5HWK828';
const META_PIXEL_ID = '796947021881915';
const CLARITY_ID = process.env.NUXT_PUBLIC_SCRIPTS_CLARITY_ID || '';
// Rewrites a Cloudflare image URL to /_ipx when Cloudflare cannot transform it (see the file for details)
const IMAGE_FALLBACK_SCRIPT = readFileSync(new URL('./app/inline/image-fallback.js', import.meta.url), 'utf8');
// Defines window.__onFirstInteraction (tracking and the home video wait for it)
const FIRST_INTERACTION_SCRIPT = readFileSync(new URL('./app/inline/first-interaction.js', import.meta.url), 'utf8');

if (!CLARITY_ID) {
    console.warn('[nuxt.config] Missing Clarity ID: set NUXT_PUBLIC_SCRIPTS_CLARITY_ID in your .env file to enable Microsoft Clarity.');
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: [
        '@nuxtjs/seo',
        '@nuxt/content',
        '@nuxt/ui',
        '@nuxt/image',
        '@nuxt/fonts',
        '@nuxt/eslint',
        'nuxt-swiper',
        'nuxt-viewport',
        '@nuxtjs/device',
        '@vueuse/nuxt',
        '@nuxt/scripts',
        'nuxt-studio',
        '@nuxtjs/i18n',
    ],
    i18n: {
        baseUrl: 'https://somsritshirt.com',
        defaultLocale: 'th',
        strategy: 'prefix_except_default',
        // ไม่ redirect ตามภาษาของ browser เพื่อให้ Googlebot เห็นทั้งสองภาษา
        detectBrowserLanguage: false,
        locales: [
            { code: 'th', language: 'th-TH', name: 'ไทย', file: 'th.json' },
            { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
        ],
    },
    app: {
        head: {
            link: [
                {
                    rel: 'apple-touch-icon',
                    sizes: '180x180',
                    href: '/favicon/apple-touch-icon.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '32x32',
                    href: '/favicon/favicon-32x32.png',
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '16x16',
                    href: '/favicon/favicon-16x16.png',
                },
                {
                    rel: 'manifest',
                    href: '/favicon/site.webmanifest',
                },
                {
                    rel: 'mask-icon',
                    href: '/favicon/safari-pinned-tab.svg',
                    color: '#a52241',
                },
                {
                    rel: 'preload',
                    href: '/fonts/DB-Helvethaica-X-500.woff2',
                    as: 'font',
                    type: 'font/woff2',
                    crossorigin: 'anonymous',
                },
                {
                    rel: 'preload',
                    href: '/fonts/DB-Helvethaica-X-700.woff2',
                    as: 'font',
                    type: 'font/woff2',
                    crossorigin: 'anonymous',
                },
                {
                    rel: 'preconnect',
                    href: 'https://somsritshirt.com',
                },
            ],
            script: [
                {
                    innerHTML: IMAGE_FALLBACK_SCRIPT,
                    tagPriority: 'critical',
                },
                {
                    innerHTML: FIRST_INTERACTION_SCRIPT,
                    tagPriority: 'critical',
                },
            ],
            meta: [
                {
                    name: 'msapplication-TileColor',
                    content: '#a52241',
                },
                {
                    name: 'theme-color',
                    content: '#ffffff',
                },
            ],
        },
    },
    image: {
        // Production: Cloudflare transforms images (/cdn-cgi/image/...), so the server does not run sharp.
        provider: 'cloudflare',
        // Without a quality Cloudflare encodes PNG sources losslessly (10x larger, no visible difference)
        cloudflare: { modifiers: { quality: 80 } },
        // Keep the /_ipx route: it is the fallback when Cloudflare fails (app/inline/image-fallback.js)
        ipx: {},
    },
    $development: {
        // /cdn-cgi/image/ only exists behind Cloudflare
        image: { provider: 'ipx' },
    },
    seo: {},
    site: {
        url: 'https://somsritshirt.com',
        // ชื่อเว็บแยกตามภาษา: nuxtSiteConfig.name ใน i18n/locales/*.json
    },
    sitemap: {
        // hreflang กำหนดเองใน server/api/__sitemap__/page.ts (เฉพาะหน้าที่มีสองภาษา)
        autoI18n: false,
        sitemapsPathPrefix: '/',
        sitemaps: {
            'page-sitemap': {
                sources: ['/api/__sitemap__/page'],
            },
            'post-sitemap': {
                sources: ['/api/__sitemap__/blog'],
            },
        },
    },
    css: ['~/assets/css/main.css'],
    devtools: { enabled: true },
    // watch: ['content/**'],
    fonts: {
        families: [
            {
                name: 'DB Helvethaica X',
                provider: 'local',
                preload: true,
            },
        ],
    },
    swiper: {
        // app/composables/useSwiper.ts replaces the module's composable (it waits until the carousel is near the screen)
        enableComposables: false,
    },
    experimental: {
        defaults: {
            // Prefetch a page when the visitor points at its link, not for every link on screen
            nuxtLink: { prefetchOn: { visibility: false, interaction: true } },
        },
    },
    colorMode: {
        preference: 'light',
        fallback: 'light',
        storageKey: 'somsri-web-color-mode',
    },
    hooks: {
        // ไฟล์ CSS จาก build สำหรับหา critical CSS ของแต่ละหน้า (server/plugins/critical-css.ts)
        'nitro:config': (config) => {
            config.serverAssets ??= [];
            config.serverAssets.push({ baseName: 'client-css', dir: join(config.buildDir!, 'dist/client/_nuxt'), pattern: '**/*.css' });
        },
        'components:extend': (components) => {
            const globals = components.filter((c) => ['UButton', 'UIcon'].includes(c.pascalName));

            globals.forEach((c) => (c.global = true));
        },
        // Swiper is loaded by app/lib/loadSwiper.ts only when a carousel is near the screen,
        // instead of on every page by the module's own plugin.
        'app:resolve': (app) => {
            app.plugins = app.plugins.filter((plugin) => !plugin.src.includes('nuxt-swiper/dist/runtime/plugins/components.client'));
        },
    },
    viewport: {
        breakpoints: {
            xs: 320,
            sm: 640,
            md: 768,
            lg: 1024,
            xl: 1280,
            '2xl': 1536,
        },

        defaultBreakpoints: {
            desktop: 'lg',
            mobile: 'xs',
            tablet: 'md',
        },

        fallbackBreakpoint: 'lg',
    },
    routeRules: {
        // Nitro serves static HTML before middleware and matches both trailing slash variants.
        '/polo': { prerender: false },
        '/custom-polo-shirt': { prerender: false },
        '/en/polo': { prerender: false },
        '/en/custom-polo-shirt': { prerender: false },
        '/tshirt': { prerender: false },
        '/sitemap_index.xml': {
            prerender: false,
            cache: { maxAge: 60 * 60 * 24 },
        },
        '/page-sitemap.xml': {
            prerender: false,
            cache: { maxAge: 60 * 60 * 24 },
        },
        '/post-sitemap.xml': {
            prerender: false,
            cache: { maxAge: 60 * 60 * 24 },
        },
        '/_ipx/**': { prerender: false },
        '/cdn-cgi/**': { prerender: false },
        // URL ภาษาอังกฤษแบบเดิม → รูปแบบใหม่ /en/...
        '/contact-en': { redirect: { to: '/en/contact', statusCode: 301 } },
        '/product-en': { redirect: { to: '/en/product-type', statusCode: 301 } },
        '/**': {
            prerender: true,
        },
    },
    nitro: {
        prerender: {
            routes: ['/'],
            // ทุกหน้าถูกระบุไว้แล้วใน app/plugins/prerender-all.server.ts ไม่ต้องไล่ตามลิงก์
            // (ถ้าไล่ตาม ลิงก์เสียในบทความเดียวจะทำให้ deploy ไม่ผ่าน)
            crawlLinks: false,
            concurrency: 1,
        },
        preset: 'bun',
        externals: {
            // ipx dynamically `require()`s "srvx/node" at runtime for its Node-style
            // request handler, so Nitro's static dependency tracer misses it and never
            // copies srvx's node adapter into .output/server/node_modules. Force it in
            // with an already-resolved absolute path (a bare specifier gets short-circuited
            // back to an external, unresolved id by this same externals plugin).
            traceInclude: [fileURLToPath(new URL('./node_modules/srvx/dist/adapters/node.mjs', import.meta.url))],
        },
    },
    compatibilityDate: '2025-07-19',
    $production: {
        scripts: {
            // Loaded on the first tap/scroll by app/plugins/tracking.client.ts
            defaultScriptOptions: { trigger: 'manual' },
            registry: {
                googleTagManager: {
                    id: GTAG_ID,
                },
                metaPixel: {
                    id: META_PIXEL_ID,
                },
                clarity: {
                    id: CLARITY_ID,
                },
            },
        },
    },
    runtimeConfig: {
        public: {
            scripts: {
                googleAnalytics: {
                    // .env
                    // NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID=<your-id>
                    id: GTAG_ID,
                },
                metaPixel: {
                    id: META_PIXEL_ID,
                },
                clarity: {
                    // .env
                    // NUXT_PUBLIC_SCRIPTS_CLARITY_ID=<your-clarity-project-id>
                    id: CLARITY_ID,
                },
            },
        },
        env: process.env.NODE_ENV || 'production',
    },
    studio: {
        repository: {
            provider: 'github', // 'github' or 'gitlab'
            owner: 'SomsriWeb',
            repo: 'somsri-web',
            branch: process.env.STUDIO_BRANCH_NAME || process.env.NUXT_PUBLIC_STUDIO_REPOSITORY_BRANCH || 'main',
        },
        route: '/_editor',
    },
    icon: {
        serverBundle: 'local',
        clientBundle: {
            scan: true,
            sizeLimitKb: 512,
        },
    },
});
