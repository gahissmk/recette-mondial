let recipes = [];

fetch("data/recipes.json")
  .then(r => r.json())
  .then(data => {
    recipes = data;
    if (document.getElementById("recipes")) renderList(recipes);
    if (document.getElementById("recipe")) renderRecipe();
    if (document.getElementById("favorites")) renderFavorites();
  });

function getCategory(r) {
  const t = r.ingredients.join(" ").toLowerCase();
  if (t.includes("poulet") || t.includes("boeuf")) return "Viande";
  if (t.includes("poisson")) return "Poisson";
  if (t.includes("légume")) return "Végétarien";
  return "Autres";
}

function getFavs() {
  return JSON.parse(localStorage.getItem("fav")) || [];
}

function toggleFav(id) {
  let fav = getFavs();
  fav = fav.includes(id) ? fav.filter(f => f !== id) : [...fav, id];
  localStorage.setItem("fav", JSON.stringify(fav));
  renderList(recipes);
  if (document.getElementById("favorites")) renderFavorites();
}

function renderList(data) {
  const c = document.getElementById("recipes");
  c.innerHTML = "";

  data.forEach(r => {
    c.appendChild(createCard(r));
  });

  document.getElementById("search").oninput = e => {
    const v = e.target.value.toLowerCase();
    renderList(recipes.filter(r => r.nom.toLowerCase().includes(v)));
  };
}

function renderFavorites() {
  const favs = getFavs();
  const c = document.getElementById("favorites");
  c.innerHTML = "";

  recipes.filter(r => favs.includes(r.uuid))
    .forEach(r => c.appendChild(createCard(r)));

  if (!c.innerHTML) {
    c.innerHTML = "<p>Aucune recette en favori ❤️</p>";
  }
}

function createCard(r) {
  const d = document.createElement("div");
  d.className = "card";
  d.innerHTML = `
    <div style="position:relative">
      <img src="${r.image}" alt="${r.nom}">
      <button class="fav">${getFavs().includes(r.uuid) ? "❤️" : "🤍"}</button>
    </div>
    <div class="card-content">
      <span class="tag">${getCategory(r)}</span>
      <h3>${r.nom}</h3>
      <a href="recipe.html?id=${r.uuid}"> </a>
    </div>
  `;
  d.onclick = () => location.href = `recipe.html?id=${r.uuid}`;
  d.querySelector(".fav").onclick = e => {
    e.stopPropagation();
    toggleFav(r.uuid);
  };
  return d;
}

function renderRecipe() {
  const id = new URLSearchParams(location.search).get("id");
  const r = recipes.find(x => x.uuid === id);
  if (!r) return;

  document.title = r.nom + " | Gourmandises Maison";

  document.getElementById("recipe").innerHTML = `
  <article class="recipe-container">
    <h1>${r.nom}</h1>
    <img src="${r.image}" alt="${r.nom}" class="recipe-image">

    <h2>🧺 Ingrédients</h2>
    <ul>${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>

    <h2>👨‍🍳 Préparation</h2>
    <ol>${(r.etapes_preparation || r.etapes).map(e => `<li>${e}</li>`).join("")}</ol>
  </article>
`;

}
