import { defineSitemapEventHandler } from "#imports"
import { queryCollection } from "@nuxt/content/nitro"
import { localizedSitemap } from "../../utils/localizedSitemap"

export default defineSitemapEventHandler(async (e) => {
	const [thDocs, enDocs] = await Promise.all([
		queryCollection(e, "content").select("path").all(), // content/page/
		queryCollection(e, "contentEn").select("path").all(), // content/page-en/
	])
	console.info(`[sitemap] page source returned ${thDocs.length} TH + ${enDocs.length} EN URLs`)

	if (thDocs.length === 0) {
		throw new Error("[sitemap] page source is empty during build")
	}

	return localizedSitemap(thDocs.map((d) => d.path), enDocs.map((d) => d.path))
})
