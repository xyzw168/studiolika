// Pilihan dan hafalan kartu disimpan di browser ini saja.
export function get(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
export function set(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
export const known = id => get('sl_cards', {})[id] ?? [];
export function setKnown(id, list) { set('sl_cards', {...get('sl_cards', {}), [id]: list}); }
