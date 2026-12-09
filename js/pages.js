/**
 * pages.js - one function per page. main.js runs the function that matches <body data-page="...">.
 * Each function reads data, builds HTML and attaches event handlers.
 * Future Java version: each page becomes a JSP and each form handler becomes a Servlet (doGet/doPost).
 */
// ---- Page-specific code ----
const pages = {
  home() {
    $("#chips").innerHTML = CATEGORIES.map(c => `<a class="chip" href="browse.html?cat=${c}">${c}</a>`).join("");
    showCards(RECIPES.slice(0, 4), $("#featured"), "");
  },
  browse() {
    const cat = $("#cat"), q = $("#q");
    cat.innerHTML = `<option value="">All categories</option>` + CATEGORIES.map(c => `<option>${c}</option>`).join("");
    cat.value = new URLSearchParams(location.search).get("cat") || "";
    const draw = () => showCards(filterRecipes(allRecipes(), cat.value, q.value), $("#list"), "No recipes match your search. Try a different word or category.");
    q.oninput = draw; cat.onchange = draw; draw();
  },
  recipe() {
    const r = allRecipes().find(x => x.id === Number(new URLSearchParams(location.search).get("id")));
    if (!r) { $("#main").innerHTML = `<p>Recipe not found. <a href="browse.html">Back to recipes</a></p>`; return; }
    $("#main").innerHTML = `<a href="browse.html">Back to recipes</a><div class="detail" style="margin-top:1rem">
    <div><div class="thumb">${esc(r.emoji)}</div></div>
    <div><span class="tag">${esc(r.category)}</span><h1>${esc(r.title)}</h1><p>${esc(r.desc)}</p>
    <p class="meta">${r.time} min, ${esc(r.difficulty)}, by ${esc(r.author)}</p>
    <button class="fav" style="position:static" data-id="${r.id}">♥</button></div></div>
    <h2 style="margin-top:1.5rem">Ingredients</h2><ul>${r.ingredients.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <h2>Steps</h2><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
    $(".fav").classList.toggle("on", favIds().includes(r.id));
  },
  login() {
    const show = (w) => { $("#loginForm").hidden = w !== "login"; $("#regForm").hidden = w !== "reg"; };
    $("#tabLogin").onclick = () => show("login"); $("#tabReg").onclick = () => show("reg"); show("login");
    const done = (name, email) => { store.set("rs_user", {name, email}); location.href = "profile.html"; };
    $("#loginForm").onsubmit = (e) => { e.preventDefault(); const em = $("#lEmail").value; done(em.split("@")[0], em); };
    $("#regForm").onsubmit = (e) => {
      e.preventDefault();
      if (!passwordsMatch($("#rPass").value, $("#rPass2").value)) { $("#regMsg").textContent = "Passwords do not match."; return; }
      done($("#rName").value.trim(), $("#rEmail").value);
    };
  },
  add() {
    $("#cat").innerHTML = CATEGORIES.map(c => `<option>${c}</option>`).join("");
    $("#addForm").onsubmit = (e) => {
      e.preventDefault();
      const u = currentUser();
      if (!u) { $("#msg").innerHTML = `Please <a href="login.html">log in</a> first.`; return; }
      const lines = (id) => $(id).value.split("\n").map(s => s.trim()).filter(Boolean);
      const list = userRecipes();
      list.push({id: Date.now(), title: $("#title").value.trim(), category: $("#cat").value, emoji: "🍽️",
        time: Number($("#time").value), difficulty: $("#diff").value, author: u.name, desc: $("#desc").value.trim(),
        ingredients: lines("#ing"), steps: lines("#steps")});
      store.set("rs_recipes", list);
      location.href = "my-recipes.html";
    };
  },
  my() {
    const u = currentUser();
    if (!u) { $("#list").innerHTML = `<p class="muted">Log in to see your recipes. <a href="login.html">Login</a></p>`; return; }
    const mine = userRecipes().filter(r => r.author === u.name);
    showCards(mine, $("#list"), "You have not added any recipes yet. Use Add Recipe to share your first one.");
  },
  favorites() {
    showCards(allRecipes().filter(r => favIds().includes(r.id)), $("#list"), "No favorites yet. Tap the heart on any recipe to save it here.");
  },
  profile() {
    const u = currentUser();
    if (!u) { $("#box").innerHTML = `<p>You are not logged in. <a href="login.html">Login or register</a></p>`; return; }
    const mine = userRecipes().filter(r => r.author === u.name).length;
    $("#box").innerHTML = `<h2>${esc(u.name)}</h2><p class="muted">${esc(u.email)}</p>
    <p>Recipes added: <b>${mine}</b><br>Favorites: <b>${favIds().length}</b></p>
    <a class="btn alt" href="my-recipes.html">My recipes</a>`;
  },
  admin() {
    const draw = () => {
      const all = allRecipes(), mine = userRecipes();
      $("#stats").innerHTML = [["Total recipes", all.length],["User-added", mine.length],["Categories", CATEGORIES.length],["Favorites saved", favIds().length]]
        .map(s => `<div class="stat"><b>${s[1]}</b>${s[0]}</div>`).join("");
      $("#rows").innerHTML = all.map(r => `<tr><td>${esc(r.title)}</td><td>${esc(r.author)}</td><td>${esc(r.category)}</td>
        <td>${mine.some(m => m.id === r.id) ? `<button class="btn danger" data-del="${r.id}">Delete</button>` : `<span class="muted">Sample</span>`}</td></tr>`).join("");
    };
    document.addEventListener("click", (e) => {
      const id = e.target.dataset.del;
      if (id) { store.set("rs_recipes", userRecipes().filter(r => r.id !== Number(id))); draw(); }
    });
    draw();
  }
};
