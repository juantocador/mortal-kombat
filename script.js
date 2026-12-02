const places = [
  {
    name: "El Bosque Viviente",
    realm: "Outworld",
    type: "Bosque maldito",
    number: "01",
    description:
      "Un laberinto de raíces que respiran y troncos con rostros atrapados.",
    lore: "Se dice que el bosque reconoce a cada intruso. Sus árboles recuerdan cada batalla y sus ramas guían a los perdidos hacia su propio final.",
    fighters: ["Reptile", "Jade"],
    tone: "forest",
  },
  {
    name: "Templo Shaolin",
    realm: "Tierra",
    type: "Santuario",
    number: "02",
    description:
      "Piedra antigua, incienso y el eco de generaciones de guerreros.",
    lore: "Lugar de entrenamiento de los monjes Shaolin. Sus patios han visto nacer alianzas y juramentos que protegen el Reino de la Tierra.",
    fighters: ["Liu Kang", "Kung Lao"],
    tone: "temple",
  },
  {
    name: "La Isla de Shang Tsung",
    realm: "Tierra",
    type: "Isla del torneo",
    number: "03",
    description: "Una fortaleza aislada donde cada puerta esconde una prueba.",
    lore: "El torneo Mortal Kombat se celebra aquí bajo la mirada de Shang Tsung. El destino de los reinos pende de cada combate.",
    fighters: ["Shang Tsung", "Sonya Blade"],
    tone: "island",
  },
  {
    name: "El Pozo de la Muerte",
    realm: "Outworld",
    type: "Arena de combate",
    number: "04",
    description: "Una arena suspendida sobre una sima interminable.",
    lore: "Los puentes sobre el vacío son escenario de duelos decisivos. Abajo, las sombras de antiguos combatientes nunca descansan.",
    fighters: ["Shao Kahn", "Kitana"],
    tone: "pit",
  },
  {
    name: "Netherrealm",
    realm: "Netherrealm",
    type: "Reino condenado",
    number: "05",
    description: "Ríos de lava iluminan un horizonte de ceniza y condena.",
    lore: "Un reino infernal gobernado por fuerzas oscuras, donde los espíritus luchan por escapar de un destino eterno.",
    fighters: ["Scorpion", "Quan Chi"],
    tone: "hell",
  },
  {
    name: "El Jardín de Edenia",
    realm: "Edenia",
    type: "Jardines reales",
    number: "06",
    description: "Un oasis de mármol y agua, hermoso incluso entre ruinas.",
    lore: "Edenia fue un reino de belleza y cultura antes de caer bajo el dominio de Outworld. Su pueblo aún sueña con recuperar su hogar.",
    fighters: ["Kitana", "Sindel"],
    tone: "garden",
  },
  {
    name: "El Mercado de Outworld",
    realm: "Outworld",
    type: "Distrito imperial",
    number: "07",
    description: "Calles abarrotadas bajo estandartes imperiales y humo.",
    lore: "El corazón cotidiano de Outworld: un lugar de comercio, rumores y resistencia silenciosa bajo el reinado de Shao Kahn.",
    fighters: ["Baraka", "Mileena"],
    tone: "market",
  },
  {
    name: "La Academia Wu Shi",
    realm: "Tierra",
    type: "Campo de entrenamiento",
    number: "08",
    description: "Un recinto sereno para forjar cuerpo, mente y disciplina.",
    lore: "Los guerreros de la Tierra se preparan aquí para defender su reino. La humildad es la primera lección y el valor, la última.",
    fighters: ["Liu Kang", "Johnny Cage"],
    tone: "academy",
  },
];

const fighters = [
  {
    name: "Scorpion",
    title: "Espectro · Shirai Ryu",
    quote: "Get over here.",
    tone: "fighter-scorpion",
    sigil: "火",
  },
  {
    name: "Sub-Zero",
    title: "Guerrero · Lin Kuei",
    quote: "El frío no conoce piedad.",
    tone: "fighter-subzero",
    sigil: "氷",
  },
  {
    name: "Kitana",
    title: "Princesa · Edenia",
    quote: "Mi reino volverá a ser libre.",
    tone: "fighter-kitana",
    sigil: "風",
  },
  {
    name: "Liu Kang",
    title: "Campeón · Reino de la Tierra",
    quote: "El destino se forja en combate.",
    tone: "fighter-liu",
    sigil: "龍",
  },
];

const realms = ["Todos", "Tierra", "Outworld", "Netherrealm", "Edenia"];
let activeRealm = "Todos";

const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );

const tabs = document.querySelector("#realm-tabs");
const grid = document.querySelector("#places");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");
const detail = document.querySelector("#detail");

tabs.innerHTML = realms
  .map(
    (realm) => `
  <button class="realm-tab${realm === "Todos" ? " active" : ""}" type="button" aria-pressed="${realm === "Todos"}" data-realm="${escapeHTML(realm)}">
    ${realm === "Todos" ? "Todos los reinos" : escapeHTML(realm)}
  </button>
`,
  )
  .join("");

document.querySelector("#fighters").innerHTML = fighters
  .map(
    (fighter, index) => `
  <article class="fighter-card ${fighter.tone}">
    <div class="fighter-art">
      <span class="fighter-sigil" aria-hidden="true">${fighter.sigil}</span>
      <span class="fighter-number">KOMBATANT / 0${index + 1}</span>
      <div class="fighter-overlay">
        <span>${escapeHTML(fighter.title)}</span>
        <h3>${escapeHTML(fighter.name)}</h3>
        <p>“${escapeHTML(fighter.quote)}”</p>
      </div>
    </div>
  </article>
`,
  )
  .join("");

function renderPlaces() {
  const query = search.value.trim().toLocaleLowerCase("es");
  const visiblePlaces = places.filter(
    (place) =>
      (activeRealm === "Todos" || place.realm === activeRealm) &&
      `${place.name} ${place.type} ${place.description} ${place.realm}`
        .toLocaleLowerCase("es")
        .includes(query),
  );

  grid.innerHTML = visiblePlaces
    .map(
      (place) => `
    <button class="place-card ${place.tone}" type="button" data-place="${place.number}" aria-label="Ver detalles de ${escapeHTML(place.name)}">
      <span class="place-art">
        <span class="place-num">${place.number}</span>
        <span class="place-pin" aria-hidden="true"></span>
        <span class="place-stamp">${escapeHTML(place.realm.toUpperCase())}</span>
      </span>
      <span class="place-info">
        <span class="place-type">${escapeHTML(place.type)}</span>
        <span class="place-title">${escapeHTML(place.name)}</span>
        <span class="place-description">${escapeHTML(place.description)}</span>
        <span class="place-explore">EXPLORAR LUGAR <span aria-hidden="true">↗</span></span>
      </span>
    </button>
  `,
    )
    .join("");

  empty.hidden = visiblePlaces.length !== 0;
}

tabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-realm]");
  if (!button) return;

  activeRealm = button.dataset.realm;
  tabs.querySelectorAll("button").forEach((tab) => {
    const isActive = tab === button;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });
  renderPlaces();
});

search.addEventListener("input", renderPlaces);

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-place]");
  if (!card) return;

  const place = places.find((item) => item.number === card.dataset.place);
  if (!place) return;

  document.querySelector("#detail-meta").textContent =
    `${place.realm.toUpperCase()} · ${place.type.toUpperCase()}`;
  document.querySelector("#detail-number").textContent = place.number;
  document.querySelector("#detail-title").textContent = place.name;
  document.querySelector("#detail-description").textContent = place.description;
  document.querySelector("#detail-lore").textContent = place.lore;
  document.querySelector("#detail-fighters").innerHTML = place.fighters
    .map((name) => `<span>⚔ ${escapeHTML(name)}</span>`)
    .join("");
  detail.showModal();
});

document
  .querySelectorAll(".detail-close, .detail-dismiss")
  .forEach((button) => {
    button.addEventListener("click", () => detail.close());
  });

detail.addEventListener("click", (event) => {
  if (event.target === detail) detail.close();
});

renderPlaces();
