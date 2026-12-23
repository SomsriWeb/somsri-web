import postcss, { type AtRule, type ChildNode, type Container, type Rule } from 'postcss';

/** rel ของไฟล์ CSS ที่ browser ยังไม่โหลด จนกว่า script ใน server/plugins/page-speed.ts จะเปลี่ยนเป็น stylesheet */
export const LAZY_STYLESHEET = 'lazy-stylesheet';

/**
 * เลือกเฉพาะ CSS ที่หน้าเว็บใช้ โดยดูจาก class ที่มีใน HTML
 * กฎที่ไม่แน่ใจจะเก็บไว้เสมอ: เกินมาเล็กน้อยไม่เป็นไร แต่ถ้าขาด หน้าจะขยับตอนไฟล์ CSS เต็มโหลดเสร็จ
 */
export function pickCriticalCss(css: string, html: string): string {
    const classes = classesIn(html);
    const keyframes = new Map<string, string>();
    const properties = new Map<string, string>();

    function pick(container: Container<ChildNode>): string {
        return (container.nodes ?? []).map((node) => (node.type === 'rule' ? pickRule(node) : node.type === 'atrule' ? pickAtRule(node) : '')).join('');
    }

    function pickRule(rule: Rule) {
        const selectors = rule.selectors.filter((selector) => isUsed(selector, classes));
        return selectors.length ? `${selectors.join(',')}{${rule.nodes.join(';')}}` : '';
    }

    function pickAtRule(rule: AtRule) {
        if (rule.name === 'font-face') return rule.toString();
        // สองอย่างนี้ใส่ต่อท้ายเฉพาะตัวที่ถูกใช้
        if (rule.name === 'property' || rule.name.endsWith('keyframes')) {
            if (rule.name === 'property') properties.set(rule.params, rule.toString());
            else keyframes.set(`${rule.name} ${rule.params}`, rule.toString());
            return '';
        }
        const content = rule.nodes ? pick(rule as Container<ChildNode>) : '';
        if (content) return `@${rule.name} ${rule.params}{${content}}`;
        // ชื่อ @layer ต้องอยู่ครบ เพราะลำดับที่ประกาศครั้งแรกกำหนดว่ากฎไหนชนะ
        return rule.name === 'layer' && rule.params ? `@layer ${rule.params};` : '';
    }

    const critical = pick(parse(css));
    const used = (name: string) => critical.includes(name);
    return (
        critical +
        [...properties].filter(([name]) => used(name)).map(([, rule]) => rule).join('') +
        [...keyframes].filter(([name]) => used(name.split(' ')[1]!)).map(([, rule]) => rule).join('')
    );
}

const parsed = new Map<string, Container<ChildNode>>();
function parse(css: string) {
    let root = parsed.get(css);
    if (!root) parsed.set(css, (root = postcss.parse(css) as Container<ChildNode>));
    return root;
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };

function classesIn(html: string) {
    const classes = new Set<string>();
    for (const [, value] of html.matchAll(/\sclass="([^"]*)"/g)) {
        const decoded = value!.replace(/&(amp|lt|gt|quot|#39);/g, (_, name) => ENTITIES[name]!);
        for (const name of decoded.split(/\s+/)) classes.add(name);
    }
    return classes;
}

const selectorClasses = new Map<string, { names: string[]; hasAlternatives: boolean }>();

function isUsed(selector: string, classes: Set<string>) {
    let info = selectorClasses.get(selector);
    if (!info) {
        // class ใน :not(...) ไม่จำเป็นต้องมีในหน้า
        const required = removeNot(selector);
        const names = [...required.matchAll(/\.((?:\\[\da-f]{1,6}\s?|\\.|[\w-]|[^\0-\x7F])+)/gi)].map((match) => unescape(match[1]!));
        // :is(.a, .b) ใช้แค่ตัวใดตัวหนึ่ง
        info = { names, hasAlternatives: /\([^()]*(?:\([^()]*\)[^()]*)*,/.test(required.replace(/\\./g, '')) };
        selectorClasses.set(selector, info);
    }
    if (!info.names.length) return true;
    return info.hasAlternatives ? info.names.some((name) => classes.has(name)) : info.names.every((name) => classes.has(name));
}

function removeNot(selector: string) {
    let start: number;
    while ((start = selector.search(/(?<!\\):not\(/)) >= 0) {
        let depth = 0;
        let end = start + 4;
        do {
            if (selector[end] === '\\') end++;
            else if (selector[end] === '(') depth++;
            else if (selector[end] === ')') depth--;
            end++;
        } while (depth > 0 && end < selector.length);
        selector = selector.slice(0, start) + selector.slice(end);
    }
    return selector;
}

/** ชื่อ class ใน CSS → ชื่อจริงใน HTML เช่น `md\:flex` → `md:flex`, `\32xl` → `2xl` */
function unescape(name: string) {
    return name.replace(/\\(?:([\da-f]{1,6})\s?|(.))/gi, (_, hex, char) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : char));
}
