export default defineEventHandler((event) => {
    const { pathname, search } = getRequestURL(event);
    const prefix = pathname.startsWith('/en/') ? '/en' : '';
    const path = pathname.slice(prefix.length);

    // In dev, serve-static forces a slash for public/custom-polo-shirt before this handler.
    if (import.meta.dev && pathname === '/custom-polo-shirt/') {
        return;
    }

    if (path === '/polo' || path === '/polo/' || path === '/custom-polo-shirt/') {
        return sendRedirect(event, prefix + '/custom-polo-shirt' + search, 301);
    }
});
