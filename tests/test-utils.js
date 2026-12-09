/**
 * Unit tests for the pure helper functions. No framework needed.
 * Run from the project folder:  node tests/test-utils.js
 */
const assert = require("assert");
const mem = {};                                   // fake localStorage so store can run in Node
global.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } };
const { esc, filterRecipes, passwordsMatch, store } = require("../js/utils.js");
const { CATEGORIES, RECIPES } = require("../js/data.js");

let passed = 0;
function test(name, fn) { fn(); passed++; console.log("PASS  " + name); }

test("esc() escapes HTML characters", () => {
  assert.strictEqual(esc('<b onclick="x">&'), "&lt;b onclick=&quot;x&quot;&gt;&amp;");
});
test("filterRecipes() with no filters returns everything", () => {
  assert.strictEqual(filterRecipes(RECIPES, "", "").length, RECIPES.length);
});
test("filterRecipes() filters by category", () => {
  const out = filterRecipes(RECIPES, "Dessert", "");
  assert.ok(out.length > 0 && out.every((r) => r.category === "Dessert"));
});
test("filterRecipes() search is case-insensitive and checks ingredients", () => {
  assert.ok(filterRecipes(RECIPES, "", "PANEER").some((r) => r.title === "Paneer Butter Masala"));
  assert.ok(filterRecipes(RECIPES, "", "peanuts").some((r) => r.title === "Poha"));
});
test("filterRecipes() returns an empty list when nothing matches", () => {
  assert.strictEqual(filterRecipes(RECIPES, "", "zzzz").length, 0);
});
test("passwordsMatch() accepts equal passwords and rejects others", () => {
  assert.ok(passwordsMatch("abc123", "abc123"));
  assert.ok(!passwordsMatch("abc123", "abc124"));
  assert.ok(!passwordsMatch("", ""));
});
test("store saves and reads values, and uses the fallback for missing keys", () => {
  store.set("k", [1, 2]);
  assert.deepStrictEqual(store.get("k", null), [1, 2]);
  assert.strictEqual(store.get("missing", "default"), "default");
});
test("sample data: unique ids, valid categories, ingredients and steps present", () => {
  assert.strictEqual(new Set(RECIPES.map((r) => r.id)).size, RECIPES.length);
  RECIPES.forEach((r) => {
    assert.ok(CATEGORIES.includes(r.category), r.title + " has an unknown category");
    assert.ok(r.ingredients.length > 0 && r.steps.length > 0, r.title + " is incomplete");
  });
});
console.log("\n" + passed + " tests passed");
