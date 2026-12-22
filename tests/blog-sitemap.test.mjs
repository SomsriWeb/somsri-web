import { expect, mock, test } from 'bun:test';

// Exercise the sitemap handler with the paths stored by Nuxt Content, without a database.
mock.module('#imports', () => ({ defineSitemapEventHandler: handler => handler }));
mock.module('@nuxt/content/nitro', () => ({
    queryCollection: (collections, name) => ({
        select: () => ({ all: async () => collections[name] }),
    }),
}));

const { default: posts } = await import('../server/api/__sitemap__/blog.ts');
const { default: pages } = await import('../server/api/__sitemap__/page.ts');

test('single-language articles retain their URL and have no alternates', async () => {
    const thai = await posts({ blog: [{ path: '/guide' }], blogEn: [] });
    const english = await posts({ blog: [], blogEn: [{ path: '/en/guide' }] });
    expect(thai.map(url => url.loc)).toEqual(['/guide']);
    expect(english.map(url => url.loc)).toEqual(['/en/guide']);
    for (const url of [...thai, ...english]) expect(url.alternatives).toBeUndefined();
});

test('only matching, indexable articles receive reciprocal hreflang', async () => {
    const urls = await posts({
        blog: [{ path: '/guide' }, { path: '/sizes' }, { path: '/fabric', noindex: true }],
        blogEn: [{ path: '/en/guide' }, { path: '/en/sizes', noindex: true }, { path: '/en/fabric' }],
    });
    expect(urls.map(url => url.loc)).toEqual(['/guide', '/sizes', '/en/guide', '/en/fabric']);
    const languages = [
        { hreflang: 'th', href: '/guide' },
        { hreflang: 'en', href: '/en/guide' },
        { hreflang: 'x-default', href: '/guide' },
    ];
    expect(urls.map(url => url.alternatives)).toEqual([languages, undefined, languages, undefined]);
});

test('regular English pages still use unprefixed collection paths, including the homepage', async () => {
    const docs = [{ path: '/' }, { path: '/blog' }];
    const urls = await pages({ content: docs, contentEn: docs });
    expect(urls.map(url => url.loc)).toEqual(['/', '/blog', '/en', '/en/blog']);
    expect(urls[0].alternatives).toEqual(urls[2].alternatives);
    expect(urls[1].alternatives).toEqual(urls[3].alternatives);
});
