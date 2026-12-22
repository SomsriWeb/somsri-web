import type { SitemapUrl } from "@nuxtjs/sitemap"

const toEnglishPath = (path: string) => (path === "/" ? "/en" : `/en${path}`)

// ระบุ hreflang เฉพาะ URL ที่มีทั้งสองภาษาใน sitemap เดียวกัน
const alternativesFor = (path: string) => [
	{ hreflang: "th", href: path },
	{ hreflang: "en", href: toEnglishPath(path) },
	{ hreflang: "x-default", href: path },
]

export function localizedSitemap(thSlugs: string[], enSlugs: string[]): SitemapUrl[] {
	const thPaths = new Set(thSlugs)
	const enPaths = new Set(enSlugs)
	const lastmod = new Date()

	return [
		...Array.from(thPaths, (path) => ({
			loc: path,
			lastmod,
			alternatives: enPaths.has(path) ? alternativesFor(path) : undefined,
		})),
		...Array.from(enPaths, (path) => ({
			loc: toEnglishPath(path),
			lastmod,
			alternatives: thPaths.has(path) ? alternativesFor(path) : undefined,
		})),
	]
}
