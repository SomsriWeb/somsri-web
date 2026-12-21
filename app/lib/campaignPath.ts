// Campaign slugs are shared by both locales, including their Facebook and GPT variants.
export function isCampaignPath(path: string) {
    return /^(?:\/en)?\/(?:landing-page-[^/]+|[^/]+-(?:fb|gpt|landing-page))\/?$/.test(path);
}
