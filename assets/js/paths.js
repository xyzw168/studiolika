// Semua tautan dihitung dari akar web, jadi halaman di folder mana pun aman.
export const ROOT = new URL('../../', import.meta.url).href;
export const url = path => new URL(path, ROOT).href;
