/**
 * ui.js - parts of the interface used on many pages: navbar, footer, recipe cards, heart button.
 * Needs utils.js and data.js to be loaded first.
 */
// ---- Shared navbar and footer ----
function renderLayout() {
  const links = [["index.html","Home","home"],["browse.html","Browse","browse"],["add-recipe.html","Add Recipe","add"],
    ["my-recipes.html","My Recipes","my"],["favorites.html","Favorites","favorites"],["profile.html","Profile","profile"],["admin.html","Admin","admin"]];
  const u = currentUser();
  $("#nav").innerHTML = `<div class="demo">Prototype: frontend demo only. No real login, database or security yet.</div>
  <header class="nav"><div class="nav-in"><a class="logo" href="index.html">🍲 RecipeShare</a>
  ${links.map(l => `<a class="link ${l[2]===page?"active":""}" href="${l[0]}">${l[1]}</a>`).join("")}
  ${u ? `<a class="btn alt" href="#" id="logout">Logout</a>` : `<a class="btn" href="login.html">Login</a>`}</div></header>`;
  $("#foot").innerHTML = `<footer>RecipeShare | College project prototype | HTML, CSS, JavaScript</footer>`;
  const lo = $("#logout");
  if (lo) lo.onclick = (e) => { e.preventDefault(); localStorage.removeItem("rs_user"); location.href = "index.html"; };
}

// ---- Recipe card ----
function card(r) {
  const on = favIds().includes(r.id);
  return `<article class="card"><a href="recipe.html?id=${r.id}"><div class="thumb">${esc(r.emoji)}</div></a>
  <button class="fav ${on?"on":""}" data-id="${r.id}" title="Add to favorites">♥</button>
  <div class="body"><span class="tag">${esc(r.category)}</span><h3>${esc(r.title)}</h3>
  <div class="meta">${r.time} min, ${esc(r.difficulty)}<br>by ${esc(r.author)}</div></div></article>`;
}
function showCards(list, el, emptyMsg) {
  el.innerHTML = list.length ? list.map(card).join("") : `<p class="muted">${emptyMsg}</p>`;
}
// One click handler for every heart button on every page
document.addEventListener("click", (e) => {
  const b = e.target.closest(".fav");
  if (!b) return;
  const id = Number(b.dataset.id), f = favIds();
  store.set("rs_favs", f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  if (page === "favorites") refreshPage(); else b.classList.toggle("on");
});

