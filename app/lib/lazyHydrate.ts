import { Comment, Fragment, createVNode, defineAsyncComponent, nextTick, type Component, type ComponentInternalInstance, type HydrationStrategy, type VNode } from 'vue';

/**
 * component ที่ hydrate ทีหลัง (lazy hydration) เมื่อเงื่อนไขใน strategy เป็นจริง
 *
 * ใช้แทน defineAsyncComponent({ hydrate }) หรือ <LazyX hydrate-on-...> ของ Nuxt ตรง ๆ เพราะ
 * - Vue (3.5.41) ปล่อย subTree เป็น null จนกว่าจะ hydrate ถ้า component ถูกถอดออก (เปลี่ยนหน้า) หรือ props เปลี่ยน
 *   ก่อน hydrate จะพังทั้งหน้า (Cannot destructure property 'type' of null) และเปลี่ยนหน้าไม่ได้
 *   จึงใส่ subTree ชั่วคราวที่ชี้ไปยัง HTML จาก server ให้ Vue ลบหรือแทนที่ได้ตามปกติ
 * - ปุ่มที่ผู้ใช้กดก่อน component hydrate (เช่น JS ยังโหลดไม่เสร็จ) ต้องไม่หายไปเฉย ๆ:
 *   hydrate ทันทีแล้วกดปุ่มนั้นให้อีกครั้ง
 */
export function lazyHydrate(loader: () => Promise<Component | { default: Component }>, hydrate: HydrationStrategy): Component {
    const component = defineAsyncComponent({ loader, hydrate }) as Component & { __asyncHydrate: AsyncHydrate };
    const asyncHydrate = component.__asyncHydrate;
    component.__asyncHydrate = (el, instance, hydrateSubTree) => {
        // ตอน hydrate จริง Vue แทนที่ subTree นี้ด้วยของจริง
        instance.subTree = serverRenderedTree(el);

        const roots = rootElements(el);
        roots.forEach((root) => waiting.add(root));
        const stopWaiting = () => roots.forEach((root) => waiting.delete(root));
        (instance.bum ??= []).push(stopWaiting);

        asyncHydrate.call(component, el, instance, () => {
            hydrateSubTree();
            whenHydrated(instance).then(() => {
                stopWaiting();
                replayPendingClick();
            });
        });
    };
    return component;
}

/** element อยู่ใน component ที่ยัง hydrate ไม่เสร็จ (กดแล้วยังไม่มีอะไรเกิดขึ้น) หรือไม่ */
export function isAwaitingHydration(element: Element): boolean {
    for (const root of waiting) if (root.contains(element)) return true;
    return false;
}

/** hydrate component ที่ครอบ element นี้ทันที (ที่ใช้ hydrateNearScreen) */
export function hydrateContaining(element: Element) {
    for (const [root, run] of hydrateNow) if (root.contains(element)) run();
}

// field ภายในของ Vue ที่ไม่อยู่ใน type สาธารณะ
type Instance = ComponentInternalInstance & { bum: (() => void)[] | null; asyncDep: Promise<unknown> | null };
type AsyncHydrate = (el: Node, instance: Instance, hydrate: () => void) => void;

/** root element ของ component ที่ยัง hydrate ไม่เสร็จ */
const waiting = new Set<Element>();
/** สั่ง hydrate ทันที (ใช้ตอนผู้ใช้กดปุ่มข้างใน) */
const hydrateNow = new Map<Element, () => void>();

// ปุ่มเดียวกับที่ script ใน server/plugins/page-speed.ts จดไว้ก่อนแอป hydrate เสร็จ
const CLICKABLE = 'button,[role="button"],[aria-haspopup]';

if (typeof document !== 'undefined') {
    document.addEventListener(
        'click',
        (event) => {
            // ก่อนแอป hydrate เสร็จ script ใน page-speed.ts จดปุ่มไว้แล้ว
            if (!window.__hydrated) return;
            const button = event.target instanceof Element ? event.target.closest<HTMLElement>(CLICKABLE) : null;
            // ลิงก์ทำงานได้เองโดยไม่ต้อง hydrate
            if (!button || button.closest('a[href]') || !isAwaitingHydration(button)) return;
            // หยุดการกดครั้งนี้แล้วกดให้ใหม่ครั้งเดียวหลัง hydrate เสร็จ
            // (บางส่วน hydrate เสร็จทันทีระหว่างนี้ ถ้าปล่อยไปจะถูกกดซ้ำสองครั้ง)
            event.preventDefault();
            event.stopPropagation();
            window.__pendingClick = button;
            hydrateContaining(button);
        },
        true,
    );
}

// component ที่มี async setup (await useAsyncData) hydrate เสร็จหลัง setup resolve
function whenHydrated(instance: Instance) {
    return Promise.resolve((instance.subTree.component as Instance | null)?.asyncDep)
        .then(() => new Promise((resolve) => setTimeout(resolve)))
        .then(() => nextTick());
}

function replayPendingClick() {
    const target = window.__pendingClick;
    // ก่อนแอป hydrate เสร็จ app/plugins/hydrated.client.ts กดให้เอง
    // ปุ่มอยู่ในส่วนที่ยัง hydrate ไม่เสร็จ: ส่วนนั้นจะกดให้เองตอนเสร็จ
    if (!target || !window.__hydrated || isAwaitingHydration(target)) return;
    window.__pendingClick = undefined;
    if (target.isConnected) target.click();
}

// key ไม่ซ้ำ: ถ้า props เปลี่ยนก่อน hydrate Vue จะลบ HTML เดิมแล้ว render ใหม่ แทนที่จะพยายาม patch ทับ
function serverRenderedTree(el: Node): VNode {
    const key = Symbol('server-rendered');
    if (isFragmentStart(el)) {
        const tree = createVNode(Fragment, { key }, []);
        tree.el = el;
        tree.anchor = closingAnchor(el);
        return tree;
    }
    const tree = createVNode(Comment, { key });
    tree.el = el;
    return tree;
}

// component ที่มีหลาย root ถูก render เป็น <!--[--> ... <!--]-->
function isFragmentStart(node: Node) {
    return node.nodeType === Node.COMMENT_NODE && (node as globalThis.Comment).data === '[';
}

function closingAnchor(start: Node): Node {
    let depth = 0;
    for (let node: Node | null = start; node; node = node.nextSibling) {
        if (node.nodeType !== Node.COMMENT_NODE) continue;
        const data = (node as globalThis.Comment).data;
        if (data === '[') depth++;
        else if (data === ']' && --depth === 0) return node;
    }
    return start;
}

function rootElements(el: Node): Element[] {
    if (!isFragmentStart(el)) return el instanceof Element ? [el] : [];
    const end = closingAnchor(el);
    const elements: Element[] = [];
    for (let node = el.nextSibling; node && node !== end; node = node.nextSibling) {
        if (node instanceof Element) elements.push(node);
    }
    return elements;
}

/** hydrate เมื่อเลื่อนใกล้ถึง (ห่างจากจอ 400px) หรือเมื่อผู้ใช้กดปุ่มข้างใน */
export const hydrateNearScreen: HydrationStrategy = (hydrate, forEach) => {
    let done = false;
    const elements: Element[] = [];
    const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) run();
    }, { rootMargin: '400px 0px' });

    function stop() {
        observer.disconnect();
        elements.forEach((element) => hydrateNow.delete(element));
    }

    function run() {
        if (done) return;
        done = true;
        stop();
        hydrate();
    }

    forEach((node) => {
        if (!(node instanceof Element)) return;
        // ผู้ใช้กดปุ่มในส่วนนี้ไปแล้ว: hydrate ทันทีเพื่อกดปุ่มนั้นให้อีกครั้ง
        if (window.__pendingClick && node.contains(window.__pendingClick)) return run();
        elements.push(node);
        hydrateNow.set(node, run);
        observer.observe(node);
    });
    // ไม่มี element ให้รอ (เช่น ส่วนที่แสดงเฉพาะใน browser)
    if (!elements.length) run();

    return stop;
};
