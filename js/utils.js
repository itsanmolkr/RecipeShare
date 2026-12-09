/**
 * utils.js - small helper functions shared by every page.
 * Pure helpers (esc, filterRecipes, passwordsMatch) have no DOM code, so they can be unit tested with Node.
 * DEMO ONLY: the data-access helpers below use localStorage. In the Java version they are replaced
 * by calls to Servlets that read and write MySQL through DAO classes.
 */
const $ = (selector) => document.querySelector(selector);
const page = typeof document !== "undefined" ? document.body.dataset.page : null;

// ---- Browser storage wrapper (demo persistence) ----
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};

// ---- Pure helpers ----
/** Escape HTML characters so user text cannot inject markup (basic XSS protection for the demo). */
const esc = (text) => String(text).replace(/[&<>"']/g,
  (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/** Return recipes matching a category (empty = all) and a search word found in the title or ingredients. */
function filterRecipes(list, category, query) {
  const q = (query || "").trim().toLowerCase();
  return list.filter((r) =>
    (!category || r.category === category) &&
    (r.title + " " + r.ingredients.join(" ")).toLowerCase().includes(q));
}

/** True when both password fields are filled and identical. */
const passwordsMatch = (a, b) => a !== "" && a === b;

// ---- Data access (future: Servlet + DAO + MySQL) ----
const userRecipes = () => store.get("rs_recipes", []);
const allRecipes = () => [...RECIPES, ...userRecipes()];
const favIds = () => store.get("rs_favs", []);
const currentUser = () => store.get("rs_user", null);

if (typeof module !== "undefined") module.exports = { esc, filterRecipes, passwordsMatch, store };
