// Inlined into <head> by nuxt.config.ts, so it runs before any <img> starts loading.
//
// Images are served by Cloudflare (/cdn-cgi/image/...). If Cloudflare cannot transform an image
// (free monthly quota used up -> error 9422, or the zone/domain has transformations turned off),
// rewrite that image to the same transformation on our own server (/_ipx/...).
(function () {
    var CF = '/cdn-cgi/image/';
    // Cloudflare fit -> ipx fit (reverse of @nuxt/image's cloudflare provider mapping)
    var FIT = { 'scale-down': 'fill', crop: 'outside', pad: 'inside' };

    function toIpx(url) {
        var start = url.indexOf(CF);
        if (start < 0) return url;
        var rest = url.slice(start + CF.length);
        var slash = rest.indexOf('/');
        if (slash < 0) return url;

        var ops = {};
        rest.slice(0, slash).split(',').forEach(function (op) {
            var eq = op.indexOf('=');
            if (eq > 0) ops[op.slice(0, eq)] = decodeURIComponent(op.slice(eq + 1));
        });
        var dpr = parseFloat(ops.dpr) || 1;
        var mods = [];
        if (ops.w) mods.push('w_' + Math.round(ops.w * dpr));
        if (ops.h) mods.push('h_' + Math.round(ops.h * dpr));
        if (ops.fit) mods.push('fit_' + (FIT[ops.fit] || ops.fit));
        if (ops.f) mods.push('f_' + (ops.f === 'auto' ? 'webp' : ops.f));
        if (ops.q) mods.push('q_' + ops.q);
        if (ops.blur) mods.push('blur_' + ops.blur);
        if (ops.sharpen) mods.push('sharpen_' + ops.sharpen);

        var src = rest.slice(slash + 1);
        return url.slice(0, start) + '/_ipx/' + (mods.join('&') || '_') + '/' + src;
    }

    // srcset URLs from Cloudflare contain commas, so split on whitespace instead of commas.
    function toIpxSrcset(srcset) {
        return srcset.replace(/\S+/g, function (token) {
            var comma = token.charAt(token.length - 1) === ',' ? ',' : '';
            var url = comma ? token.slice(0, -1) : token;
            return url.indexOf(CF) < 0 ? token : toIpx(url) + comma;
        });
    }

    // Returns true if something was rewritten. URLs that already point to /_ipx are left alone,
    // so an image that also fails on /_ipx does not loop.
    function fallback(img) {
        var changed = false;
        var sources = img.parentNode && img.parentNode.tagName === 'PICTURE' ? img.parentNode.querySelectorAll('source') : [];
        for (var i = 0; i < sources.length; i++) {
            var set = sources[i].getAttribute('srcset');
            if (set && set.indexOf(CF) >= 0) {
                sources[i].setAttribute('srcset', toIpxSrcset(set));
                changed = true;
            }
        }
        var srcset = img.getAttribute('srcset');
        if (srcset && srcset.indexOf(CF) >= 0) {
            img.setAttribute('srcset', toIpxSrcset(srcset));
            changed = true;
        }
        var src = img.getAttribute('src');
        if (src && src.indexOf(CF) >= 0) {
            img.setAttribute('src', toIpx(src));
            changed = true;
        }
        return changed;
    }

    // <img> elements in the page (error events do not bubble, so listen in the capture phase)
    window.addEventListener(
        'error',
        function (event) {
            var target = event.target;
            if (target && target.tagName === 'IMG') fallback(target);
        },
        true
    );

    // <NuxtImg placeholder> preloads the full image with `new Image()` + `img.decode()`, outside the page.
    // Retry that preload on /_ipx so the placeholder is still replaced by the real image.
    var NativeImage = window.Image;
    var nativeDecode = NativeImage.prototype.decode;
    function Image(width, height) {
        var img = arguments.length > 1 ? new NativeImage(width, height) : arguments.length ? new NativeImage(width) : new NativeImage();
        if (nativeDecode) {
            img.decode = function () {
                return nativeDecode.call(img).catch(function (error) {
                    if (fallback(img)) return nativeDecode.call(img);
                    throw error;
                });
            };
        } else {
            // older browsers: NuxtImg falls back to img.onload / img.onerror
            img.addEventListener('error', function () {
                fallback(img);
            });
        }
        return img;
    }
    Image.prototype = NativeImage.prototype;
    window.Image = Image;
})();
