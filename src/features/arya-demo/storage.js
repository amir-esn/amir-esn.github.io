// Persists only what the visitor changed (price and reorder edits, added products), never the generated data.
import { CATEGORIES } from './data.js';
import { validateProduct } from './logic.js';

export const STORAGE_KEY = 'arya-demo:v2';
const VERSION = 2;
export const MAX_ADDED = 50; // enforced both when adding and when loading saved data
export const emptyState = () => ({ edits: {}, added: [] });

const isPlainObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** Validates saved JSON against the current product list. Anything unexpected makes the whole state invalid. */
export function parseSaved(raw, baseProducts) {
  if (raw == null) return { state: emptyState(), status: 'empty' };
  let data;
  try { data = JSON.parse(raw); } catch { return { state: emptyState(), status: 'invalid' }; }
  const invalid = { state: emptyState(), status: 'invalid' };
  if (!isPlainObject(data) || data.version !== VERSION || !isPlainObject(data.edits) || !Array.isArray(data.added)) return invalid;
  const baseIds = new Set(baseProducts.map((p) => p.id));
  for (const [id, edit] of Object.entries(data.edits)) {
    if (!baseIds.has(id) || !isPlainObject(edit)) return invalid;
    const keys = Object.keys(edit);
    if (!keys.length || keys.some((k) => k !== 'price' && k !== 'reorder')) return invalid;
    if (Object.keys(validateProduct(edit)).length) return invalid;
  }
  if (data.added.length > MAX_ADDED) return invalid;
  const seen = new Set();
  for (const p of data.added) {
    if (!isPlainObject(p) || typeof p.id !== 'string' || !/^D-\d{1,3}$/.test(p.id) || seen.has(p.id)) return invalid;
    seen.add(p.id);
    const allowed = ['id', 'name', 'category', 'price', 'cost', 'opening', 'reorder'];
    if (Object.keys(p).some((k) => !allowed.includes(k))) return invalid;
    if (Object.keys(validateProduct(p, { isNew: true })).length || !('price' in p) || !('reorder' in p)) return invalid;
  }
  return { state: { edits: data.edits, added: data.added }, status: 'ok' };
}

export function getStorage() {
  try { return window.localStorage; } catch { return null; } // Can throw when storage is disabled.
}

export function loadState(storage, baseProducts) {
  if (!storage) return { state: emptyState(), status: 'unavailable' };
  let raw;
  try { raw = storage.getItem(STORAGE_KEY); } catch { return { state: emptyState(), status: 'unavailable' }; }
  const result = parseSaved(raw, baseProducts);
  if (result.status === 'invalid') { try { storage.removeItem(STORAGE_KEY); } catch { /* ignore */ } }
  return result;
}

export function saveState(storage, state) {
  if (!storage) return false;
  try {
    const isEmpty = !Object.keys(state.edits).length && !state.added.length;
    if (isEmpty) storage.removeItem(STORAGE_KEY);
    else storage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, ...state }));
    return true;
  } catch { return false; } // Quota exceeded or blocked: changes stay for this visit only.
}

export function applyState(baseProducts, state) {
  return [
    ...baseProducts.map((p) => ({ ...p, ...state.edits[p.id] })),
    ...state.added.map((p) => ({ ...p, name: { en: p.name.trim(), fa: p.name.trim() } })),
  ];
}

export const nextAddedId = (state) => `D-${String(state.added.length + 1).padStart(3, '0')}`;

// The two state changes below are pure so the same rules can be unit-tested and used by the React hook.
// Anything they accept is accepted again by parseSaved after a page refresh.

/** Returns { state, errors }. On errors the state is returned unchanged. */
export function addProductToState(state, draft) {
  if (state.added.length >= MAX_ADDED) return { state, errors: { form: 'limitReached' } };
  const errors = validateProduct(draft, { isNew: true });
  if (Object.keys(errors).length) return { state, errors };
  const { name, category, price, cost, opening, reorder } = draft;
  const product = { id: nextAddedId(state), name: name.trim(), category, price, cost, opening, reorder };
  return { state: { ...state, added: [...state.added, product] }, errors: {} };
}

/** Changes the list price and/or reorder point of a seeded or added product. */
export function editProductInState(state, id, patch) {
  const allowed = Object.fromEntries(Object.entries(patch).filter(([k]) => k === 'price' || k === 'reorder'));
  const errors = validateProduct(allowed);
  if (!Object.keys(allowed).length || Object.keys(errors).length) return { state, errors };
  if (id.startsWith('D-')) {
    return { state: { ...state, added: state.added.map((p) => (p.id === id ? { ...p, ...allowed } : p)) }, errors: {} };
  }
  return { state: { ...state, edits: { ...state.edits, [id]: { ...state.edits[id], ...allowed } } }, errors: {} };
}

export const categoryIds = CATEGORIES.map((c) => c.id);
