<script setup lang="ts">
import logos from './logos.json';

// Lead each row with the artist and company logos from the campaign.
const artists = [18, 25, 22, 8, 5, 16, 20, 14, 11, 27, 30, 32, 38, 40, 42, 35, 1, 2, 31, 28, 34];
const companies = [7, 17, 19, 10, 12, 3, 4, 9];
const remaining = logos.map((_, i) => i + 1).filter((id) => !artists.includes(id) && !companies.includes(id));
const rows = [artists, [...companies, ...remaining]].map((row) => row.map((id) => logos[id - 1]!));
</script>

<template>
    <section id="clients" class="bu-clients" aria-labelledby="bu-clients-heading">
        <h2 id="bu-clients-heading">ลูกค้าของเรา</h2>
        <div id="logos" class="bu-logos">
            <ul v-for="(row, i) in rows" :key="i" :aria-label="'โลโก้ลูกค้า แถวที่ ' + (i + 1)" :style="{ '--count': row.length }" tabindex="0">
                <li v-for="(logo, index) in row" :key="logo.src" :style="{ '--index': index }">
                    <img :src="logo.src" :alt="logo.alt" loading="lazy" :width="logo.width" >
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.bu-clients {
    box-sizing: border-box;
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(30px, 4vw, 48px) 24px 0;
}
.bu-clients h2 {
    margin: 0 0 20px;
    font-size: clamp(32px, 3.4vw, 46px);
    line-height: 1.2;
    font-weight: 700;
}
.bu-logos {
    display: grid;
    gap: 16px;
}
.bu-logos ul {
    display: flex;
    margin: 0;
    padding: 0;
    min-width: 0;
    list-style: none;
    overflow-x: auto;
}
.bu-logos li {
    display: grid;
    place-items: center;
    grid-template-rows: minmax(0, 1fr);
    flex: 0 0 clamp(128px, 16vw, 178px);
    height: 62px;
}
.bu-logos img {
    display: block;
    max-width: 90%;
    max-height: 100%;
    object-fit: contain;
}

/* Stagger the logos on the same path to avoid duplicating images and alt text.
   Without motion, each row remains a keyboard- and touch-scrollable list. */
@media (prefers-reduced-motion: no-preference) {
    .bu-logos ul {
        overflow: clip;
    }
    .bu-logos li {
        animation: bu-slide calc(5s * var(--count)) linear infinite;
        animation-delay: calc(5s * (1 + var(--index) - var(--count)));
    }
    .bu-logos ul:last-child li {
        animation-direction: reverse;
        animation-delay: calc(-5s * (1 + var(--index)) - 2.5s);
    }
    .bu-logos ul:is(:hover, :focus) li {
        animation-play-state: paused;
    }
}
@keyframes bu-slide {
    from {
        transform: translateX(calc((var(--count) - var(--index) - 1) * 100%));
    }
    to {
        transform: translateX(calc((-1 - var(--index)) * 100%));
    }
}
@media (max-width: 767px) {
    .bu-clients {
        padding-inline: 16px;
    }
    .bu-clients h2 {
        margin-bottom: 14px;
    }
    .bu-logos {
        gap: 10px;
    }
    .bu-logos li {
        height: 52px;
    }
    .bu-logos img {
        max-width: 76%;
    }
}
</style>
