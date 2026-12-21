import { defineSitemapEventHandler } from "#imports"
import { queryCollection } from "@nuxt/content/nitro"
import { localizedSitemap } from "../../utils/localizedSitemap"

export default defineSitemapEventHandler(async (e) => {
	const [thPosts, enPosts] = await Promise.all([
		queryCollection(e, "blog").select("path", "noindex").all(),
		queryCollection(e, "blogEn").select("path", "noindex").all(),
	])
	console.info(`[sitemap] blog source returned ${thPosts.length} TH + ${enPosts.length} EN URLs`)

	if (thPosts.length === 0 && enPosts.length === 0) {
		throw new Error("[sitemap] blog source is empty during build")
	}

	// blogEn เก็บ path พร้อม /en อยู่แล้ว ตัดออกก่อนจับคู่ slug กับฉบับไทย
	return localizedSitemap(
		thPosts.filter((post) => !post.noindex).map((post) => post.path),
		enPosts.filter((post) => !post.noindex).map((post) => post.path.slice("/en".length) || "/")
	)
})
