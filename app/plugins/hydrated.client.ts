declare global {
    interface Window {
        __hydrated?: boolean;
        __pendingClick?: HTMLElement;
        __onFirstInteraction?: (callback: () => void) => void;
    }
}

/** กดปุ่มที่ผู้ใช้กดไว้ก่อน hydrate เสร็จให้อีกครั้ง (คู่กับ server/plugins/page-speed.ts) */
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('app:suspense:resolve', () => {
        if (window.__hydrated) return;
        window.__hydrated = true;
        const target = window.__pendingClick;
        window.__pendingClick = undefined;
        if (target?.isConnected) nextTick(() => target.click());
    });
});
