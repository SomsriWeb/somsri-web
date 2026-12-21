import { readdirSync } from 'node:fs';
import { defineContentConfig, defineCollection, property } from '@nuxt/content';
import { z } from 'zod/v4';

const commonContentSchema = z.object({
    activeNavbar: z.boolean().default(false),
    contentSpacing: z.boolean().default(true),
    lineLink: z.string().default('https://line.me/R/ti/p/%40diz8986o'),
    image: property(z.string()).editor({ input: 'media' }),
    date: z.string(),
    author: z.string(),
    lineFloatingButton: z.boolean().default(true),
    navbar: z.boolean().default(true),
    footer: z.boolean().default(true),
    noindex: z.boolean().default(false),
    'เพิ่ม script ใน head': z
        .array(
            z.object({
                type: z.string().optional(),
                src: z.string().url(),
                content: z.string().optional(),
                async: z.boolean().optional(),
                defer: z.boolean().optional(),
            }),
        )
        .default([]),
});

// Page URLs (including the old /polo redirect) take precedence over new English posts.
const englishPageFiles = readdirSync(new URL('./content/page-en/', import.meta.url)).filter((file) => file.endsWith('.md'));

export default defineContentConfig({
    collections: {
        content: defineCollection({
            type: 'page',
            source: {
                include: 'page/*.md',
                // เก็บต้นฉบับไว้ แต่ไม่สร้างหน้าไทยและ sitemap สำหรับ URL ที่ redirect แล้ว
                exclude: ['page/polo.md'],
                prefix: '/',
            },
            schema: commonContentSchema,
        }),

        // หน้าภาษาอังกฤษ: ใช้ชื่อไฟล์เดียวกับฉบับไทยใน page/ → URL /en/<ชื่อไฟล์>
        contentEn: defineCollection({
            type: 'page',
            source: {
                include: 'page-en/*.md',
                exclude: ['page-en/polo.md'],
                prefix: '/',
            },
            schema: commonContentSchema,
        }),

        blog: defineCollection({
            type: 'page',
            source: {
                include: 'blog/*.md',
                prefix: '/',
            },
            schema: commonContentSchema,
        }),

        // Studio uses the document path for its preview. Store the full English URL here.
        blogEn: defineCollection({
            type: 'page',
            source: {
                include: 'blog-en/*.md',
                exclude: englishPageFiles.map((file) => `blog-en/${file}`),
                prefix: '/en',
            },
            schema: commonContentSchema,
        }),

        // Studio builds its folder tree from documents, even before the first post exists.
        blogEnFolder: defineCollection({
            type: 'data',
            source: 'blog-en/.navigation.yml',
            schema: z.object({ title: z.string() }),
        }),

        navbar: defineCollection({
            type: 'data',
            source: 'data/navbar.json',
            schema: z.object({
                main: z.array(
                    z.object({
                        label: z.string(),
                        'label-en': z.string(),
                        url: z.string(),
                    }),
                ),
                products: z
                    .object({
                        previewCategories: z
                            .array(
                                z.object({
                                    id: z.string(),
                                    label: z.string(),
                                    'label-en': z.string(),
                                    url: z.string(),
                                    image: property(z.string()).editor({ input: 'media' }),
                                    desc: z.string().optional(),
                                    'desc-en': z.string().optional(),
                                }),
                            )
                            .optional(),
                        shrinkCategories: z
                            .array(
                                z.object({
                                    id: z.string(),
                                    label: z.string(),
                                    'label-en': z.string(),
                                    url: z.string(),
                                    image: property(z.string()).editor({ input: 'media' }),
                                    desc: z.string().optional(),
                                    'desc-en': z.string().optional(),
                                }),
                            )
                            .optional(),
                    })
                    .optional(),
            }),
        }),

        product: defineCollection({
            type: 'data',
            source: 'data/product/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                url: z.string(),
                featured: z.boolean().optional(),
                order: z.number(),
            }),
        }),

        screen: defineCollection({
            type: 'data',
            source: 'data/screen/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                url: z.string(),
                order: z.number(),
                category: z.string().optional(),
            }),
        }),

        portfolioCard: defineCollection({
            type: 'data',
            source: 'data/portfolio-card/**.json',
            schema: z.object({
                image: z.string(),
                alt: z.string(),
                'alt-en': z.string().optional(),
                order: z.number(),
            }),
        }),

        portfolioReview: defineCollection({
            type: 'data',
            source: 'data/portfolio-review/**.json',
            schema: z.object({
                image: z.string(),
                alt: z.string(),
                'alt-en': z.string().optional(),
                order: z.number(),
            }),
        }),

        pin: defineCollection({
            type: 'data',
            source: 'data/pin/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                url: z.string(),
                order: z.number(),
                category: z.string().optional(),
            }),
        }),

        print: defineCollection({
            type: 'data',
            source: 'data/print/**.json',
            schema: z.object({
                name: z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                url: z.string(),
                order: z.number(),
            }),
        }),

        footerMenu: defineCollection({
            type: 'data',
            source: 'data/footer-menu/**.json',
            schema: z.object({
                label: z.string(),
                url: z.string(),
                order: z.number(),
            }),
        }),

        portCardArtist: defineCollection({
            type: 'data',
            source: 'data/port-card-artist/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string().optional(),
                method: z.string(),
                'method-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
            }),
        }),

        portCardOrganization: defineCollection({
            type: 'data',
            source: 'data/port-card-organization/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string().optional(),
                method: z.string(),
                'method-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
            }),
        }),

        portCardOther: defineCollection({
            type: 'data',
            source: 'data/port-card-other/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string().optional(),
                method: z.string(),
                'method-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
            }),
        }),

        fabric: defineCollection({
            type: 'data',
            source: 'data/fabric/**.json',
            schema: z.object({
                name: z.string(),
                alt: z.string().optional(),
                imgUrl: property(z.string()).editor({ input: 'media' }),
                popupImageUrl: property(z.string()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),

        sportCarousel: defineCollection({
            type: 'data',
            source: 'data/sportcarousel/**.json',
            schema: z.object({
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                order: z.number(),
            }),
        }),

        priceCarousel: defineCollection({
            type: 'data',
            source: 'data/price/carousel/**.json',
            schema: z.object({
                uid: z.string(),
                name: z.string(),
                'name-en': z.string().optional(),
                imageUrl: property(z.string()).editor({ input: 'media' }),
                conditions: z.array(
                    z.object({
                        text: z.string(),
                        'text-en': z.string().optional(),
                    }),
                ),
                priceLists: z.array(
                    z.object({
                        fabricName: z.string(),
                        'fabricName-en': z.string().optional(),
                        rates: z.array(
                            z.object({
                                min: z.number(),
                                max: z.number().nullable(),
                                price: z.number().nullable(),
                            }),
                        ),
                    }),
                ),
                order: z.number(),
            }),
        }),

        priceTab: defineCollection({
            type: 'data',
            source: 'data/price/tab/**.json',
            schema: z.object({
                uid: z.string(),
                name: z.string(),
                'name-en': z.string().optional(),
                imageUrl: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                order: z.number(),
            }),
        }),
        stepOrder: defineCollection({
            type: 'data',
            source: 'data/steporder/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),

        brandService: defineCollection({
            type: 'data',
            source: 'data/brand/**.json',
            schema: z.object({
                name: z.string(),
                method: z.string(),
                'method-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                order: z.number(),
            }),
        }),

        brandPortCard: defineCollection({
            type: 'data',
            source: 'data/brand/brandportcard/**.json',
            schema: z.object({
                image: property(z.string()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),
        mask: defineCollection({
            type: 'data',
            source: 'data/mask/**.json',
            schema: z.object({
                name: z.string(),
                'name-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                order: z.number(),
            }),
        }),

        whyChooseSomsri: defineCollection({
            type: 'data',
            source: 'data/why-choose-somsri/**.json',
            schema: z.object({
                label: z.string(),
                'label-en': z.string().optional(),
                icon: z.string().optional(),
                image: property(z.string().optional()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),

        social: defineCollection({
            type: 'data',
            source: 'data/social/**.json',
            schema: z.object({
                label: z.string(),
                'label-en': z.string().optional(),
                label2: z.string().optional(),
                icon: z.string().optional(),
                order: z.number(),
                url: z.string().optional(),
            }),
        }),

        howToOrder: defineCollection({
            type: 'data',
            source: 'data/how-to-order/**.json',
            schema: z.object({
                title: z.string(),
                'title-en': z.string().optional(),
                description: z.string(),
                'description-en': z.string().optional(),
                image: property(z.string()).editor({ input: 'media' }),
                badge: z.string().optional(),
                'badge-en': z.string().optional(),
                badgeIsLink: z.boolean().optional(),
                order: z.number(),
            }),
        }),

        whatCostSaving: defineCollection({
            type: 'data',
            source: 'data/what-cost-saving/**.json',
            schema: z.object({
                label: z.string(),
                'label-en': z.string().optional(),
                icon: z.string().optional(),
                image: property(z.string().optional()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),

        hatStyles: defineCollection({
            type: 'data',
            source: 'data/hat-styles/new-hat-styles/**.json',
            schema: z.object({
                image: property(z.string()).editor({ input: 'media' }),
                label: z.string(),
                'label-en': z.string().optional(),
                priceperunit: z.array(z.number()),
                order: z.number(),
            }),
        }),

        fabrics: defineCollection({
            type: 'data',
            source: 'data/fabrics/**',
            schema: z.object({
                uid: z.string(),
                imageUrl: property(z.string()).editor({ input: 'media' }),
                imageAlt: z.string().optional(),
                'imageAlt-en': z.string().optional(),
                popupImageUrl: property(z.string().optional()).editor({ input: 'media' }),
                popupImageAlt: z.string().optional(),
                'popupImageAlt-en': z.string().optional(),
                forProductType: z.array(z.enum(['tshirt', 'polo', 'sport', 'totebag', 'hat', 'mask', 'brand', 'pants', 'other', 'fabric-specification'])),
                nameTh: z.string(),
                nameEn: z.string(),
                recommendForStyle: z.string(),
                'recommendForStyle-en': z.string().optional(),
                advantage: z.array(z.string()),
                'advantage-en': z.array(z.string()).optional(),
                disadvantage: z.array(z.string()),
                'disadvantage-en': z.array(z.string()).optional(),
                order: z.number(),
                gramWeight: z.number().optional(),
            }),
        }),

        priceLists: defineCollection({
            type: 'data',
            source: 'data/price/**.json',
            schema: z.object({
                id: z.string(),
                productId: z.string(),
                prices: z.array(
                    z.object({
                        id: z.string(),
                        fabricId: z.string(),
                        lists: z.array(
                            z.object({
                                minOrder: z.number(),
                                maxOrder: z.number(),
                                price: z.number(),
                                attributes: z.array(
                                    z.object({
                                        label: z.string(),
                                        'label-en': z.string().optional(),
                                    }),
                                ),
                            }),
                        ),
                    }),
                ),
            }),
        }),

        whyYouShouldChooseSomsri: defineCollection({
            type: 'data',
            source: 'data/why-you-should-choose-somsri/**.json',
            schema: z.object({
                uid: z.string(),
                title: z.string(),
                'title-en': z.string(),
                description: z.string(),
                'description-en': z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                order: z.number(),
            }),
        }),


        poloProduct: defineCollection({
            type: 'data',
            source: 'data/polo-product/**.json',
            schema: z.object({
                name: z.string(),
                image: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                order: z.number(),
            }),
        }),
        size: defineCollection({
            type: 'data',
            source: 'data/size/tab/**.json',
            schema: z.object({
                uid: z.string(),
                name: z.string(),
                'name-en': z.string().optional(),
                imageUrl: property(z.string()).editor({ input: 'media' }),
                alt: z.string().optional(),
                'alt-en': z.string().optional(),
                order: z.number(),
            }),
        }),

        mediaVideos: defineCollection({
            type: 'data',
            source: 'data/media-videos/**.json',
            schema: z.object({
                videoId: z.string(),
                title: z.string().optional(),
                'title-en': z.string().optional(),
                category: z.string().optional(),
                platform: z.enum(['youtube', 'facebook']).default('youtube'),
                order: z.number(),
                thumbnail: z.string().optional(),
                muted: z.boolean().optional(),
                aspectRatio: z.enum(['16/9', '9/16']).optional(),
            }),
        }),

        collaborators: defineCollection({
            type: 'data',
            source: 'data/collaborators/**.json',
            schema: z.object({
                src: z.string(),
                alt: z.string(),
                'alt-en': z.string().optional(),
                category: z.string().optional(),
                row: z.number().optional(),
                order: z.number(),
            }),
        }),
    },
});
