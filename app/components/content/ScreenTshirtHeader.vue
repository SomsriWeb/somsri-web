<script setup lang="ts">

interface Slots {

	/**
     * ข้อความรายละเอียด (เเสดงผลเป็น H1)
     */
	title(): string;
	
	/**
     * ข้อความรายละเอียด (เเสดงผลเป็น P)
     */
	description(): string;
}
defineSlots<Slots>();
const { locale } = useI18n();


</script>



<template>
	<div>
		<header>
			<NuxtImg src="/screen-tshirt-service/bg.png" class="w-screen h-screen object-cover" />
			<div class="absolute inset-0 bg-black/30" />
			<div
				class="absolute grid grid-cols-2 gap-5 bottom-[3rem] px-5 md:px-[4.6rem] text-white"
			>
				<div>
					<p class="text-xl text-white">{{ $t('brand') }}</p>
					<h1 class="text-6xl font-bold"><slot name="title" mdc-unwrap="p" /></h1>
					<p class="font-light text-xl mb-5">
						<slot name="description" mdc-unwrap="p" />
					</p>
				</div>

				<div>
					<ProseImg class="w-full" src="/screen-tshirt-service/tshirt.png" :alt="locale === 'en' ? 'Screen-printed T-shirt' : ''" />
				</div>
			</div>
		</header>
	</div>
</template>
