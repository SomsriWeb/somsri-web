export function scrollRow(id: 'samples' | 'reviews' | 'techs', direction: -1 | 1) {
    const row = document.getElementById(id);
    if (!row) return;

    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * row.clientWidth * 0.8;
    if (direction > 0 && row.scrollLeft >= end - 4) left = 0;
    if (direction < 0 && row.scrollLeft <= 4) left = end;

    row.scrollTo({
        left: Math.max(0, Math.min(end, left)),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
}
