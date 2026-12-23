import type { Component } from 'vue';
import { hydrateNearScreen, lazyHydrate } from './lazyHydrate';

/**
 * component ในหน้า content (Markdown) hydrate เมื่อเลื่อนใกล้ถึง ทีละตัวคนละ task
 * แทนการ hydrate ทั้งหน้ารวดเดียว ทำให้ main thread ไม่ค้างตอนโหลดหน้า (Total Blocking Time)
 * ก่อน hydrate ยังเห็น HTML จาก server และลิงก์กดได้ตามปกติ
 */

// Prose* แทนแท็ก Markdown ธรรมดา (p, h1, img...) ตัวเล็กและมีเยอะ ให้ hydrate ไปพร้อมตัวแม่
const modules = import.meta.glob<{ default: Component }>(['../components/content/*.vue', '!../components/content/Prose*.vue']);

export const lazyContentComponents: Record<string, Component> = Object.fromEntries(
    Object.entries(modules).map(([path, load]) => [path.slice(path.lastIndexOf('/') + 1, -'.vue'.length), lazyHydrate(load, hydrateNearScreen)]),
);
