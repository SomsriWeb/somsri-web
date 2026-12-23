import { expect, test } from 'bun:test';
import { pickCriticalCss } from '../server/utils/criticalCss.ts';

const pick = (css, classes) => pickCriticalCss(css, `<div class="${classes}"></div>`);

test('keeps rules whose classes are on the page and drops the rest', () => {
    expect(pick('.a{color:red}.b{color:blue}.a .b{top:0}p{margin:0}', 'a')).toBe('.a{color:red}p{margin:0}');
    expect(pick('.a:hover,.b{color:red}', 'a')).toBe('.a:hover{color:red}');
});

test('keeps Tailwind selectors wrapped in :where() and :is()', () => {
    const css = ':where(.space-y-8>:not(:last-child)){margin:1px}:is(.\\*\\:my-0>*){margin:0}';
    expect(pick(css, 'space-y-8 *:my-0')).toBe(css);
    expect(pick(css, 'other')).toBe('');
    expect(pick('.x:is(:where(.dark) *){color:red}', 'x')).toBe('');
    expect(pick(':is(.a,.b) p{color:red}', 'b')).toBe(':is(.a,.b) p{color:red}');
});

test('classes inside :not() do not have to be on the page', () => {
    expect(pick('.a:not(.b,:where(.c *)){color:red}', 'a')).toBe('.a:not(.b,:where(.c *)){color:red}');
});

test('matches escaped class names', () => {
    const css = '.\\32xl\\:flex{display:flex}.top-\\[50\\%\\]{top:50%}.\\[\\&\\>p\\]\\:m-0>p{margin:0}';
    expect(pick(css, '2xl:flex top-[50%] [&amp;>p]:m-0')).toBe(css);
});

test('keeps the layer order, and only the keyframes in use', () => {
    const css = '@layer base,utilities;@layer utilities{.x{top:0}}@keyframes spin{to{top:0}}@keyframes fade{to{top:0}}.a{animation:spin 1s}';
    expect(pick(css, 'a')).toBe('@layer base,utilities;@layer utilities;.a{animation:spin 1s}@keyframes spin{to{top:0}}');
});
