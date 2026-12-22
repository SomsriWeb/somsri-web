// โหลดเฉพาะหน้าที่มี <Vue3Marquee>
export default defineNuxtPlugin((nuxtApp) => {
	nuxtApp.vueApp.component(
		"Vue3Marquee",
		defineAsyncComponent(() => import("vue3-marquee").then((m) => m.Vue3Marquee))
	)
})
