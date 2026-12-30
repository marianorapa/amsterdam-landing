/* =========================================================
   CONFIGURACIÓN: editá solo esta parte
   ========================================================= */

// Link de la tienda de Mercado Libre (se aplica a todos los botones de compra)
const MERCADO_LIBRE_URL = "https://www.mercadolibre.com.ar/tienda/amsterdamarg";

// Link de Instagram
const INSTAGRAM_URL = "https://www.instagram.com/amsterdamarg/";

// Reseñas: agregá o quitá objetos y el carrusel se arma solo.
// foto = foto del producto, avatar = foto de la persona (opcional)
const REVIEWS = [
  { nombre: "Clienta", estrellas: 5, texto: "Hermosa mi compra, excelente atención y llegó en tiempo y forma.", avatar: "img/avatar-1.jpg", foto: "img/review-1.jpg" },
  { nombre: "Clienta", estrellas: 5, texto: "Todo perfecto! Super recomendable.", avatar: "img/avatar-2.jpg", foto: "img/review-2.jpg" },
  { nombre: "Clienta", estrellas: 5, texto: "Muy buena calidad y una atención increíble.", avatar: "img/avatar-3.jpg", foto: "img/review-3.jpg" },
];

/* ---------------------------------------------------------
   CATÁLOGO: una sola estructura para todo el sitio.
   Alimenta: las tarjetas de la home, el menú lateral y las
   páginas de catálogo/subcatálogo (#/catalogo/categoria/sub).
   - id: va en la URL (sin espacios ni tildes)
   - nombre: lo que se ve
   - img: foto de la tarjeta (solo en el primer nivel)
   - hijos: subcategorías (se pueden anidar todos los niveles que quieras)
   - hijos es opcional: sin hijos, la categoría va directo a sus productos.
   --------------------------------------------------------- */
const CATALOG = [
  { id: "relojes", nombre: "Relojes", img: "img/cat-relojes-marca.jpg", hijos: [
    { id: "por-marca", nombre: "Relojes por marca", hijos: [
      { id: "casio", nombre: "Casio" },
      { id: "knock-out", nombre: "Knock Out" },
      { id: "mistral", nombre: "Mistral" },
      { id: "prune", nombre: "Prüne" },
      { id: "tressa", nombre: "Tressa" },
    ]},
    { id: "hombre", nombre: "Relojes de Hombre" },
    { id: "mujer", nombre: "Relojes de Mujer" },
  ]},
  { id: "abridores", nombre: "Abridores", img: "img/cat-abridores-oro.jpg", hijos: [
    { id: "ch", nombre: "CH" },
    { id: "lili", nombre: "Lili" },
    { id: "plata-925", nombre: "Plata 925" },
  ]},
  { id: "despertadores", nombre: "Despertadores", img: "img/cat-despertadores.jpg", hijos: [
    { id: "mistral", nombre: "Mistral" },
    { id: "tressa", nombre: "Tressa" },
  ]},
  { id: "cadenitas", nombre: "Cadenitas", img: "img/cat-cadenitas.jpg" },
  { id: "esclavas", nombre: "Esclavas", img: "img/cat-esclavas.jpg" },
  { id: "calculadoras", nombre: "Calculadoras", img: "img/cat-calculadoras.jpg" },
  { id: "radios", nombre: "Radios", img: "img/cat-radios.jpg" },
];

/* Tarjetas con foto de la home: cada una apunta a una ruta del CATALOG. */
const HOME_CARDS = [
  { nombre: "Relojes por Marca", img: "img/cat-relojes-marca.jpg", ruta: ["relojes", "por-marca"] },
  { nombre: "Relojes de Hombre", img: "img/cat-relojes-hombre.jpg", ruta: ["relojes", "hombre"] },
  { nombre: "Relojes de Mujer", img: "img/cat-relojes-mujer.jpg", ruta: ["relojes", "mujer"] },
  { nombre: "Despertadores", img: "img/cat-despertadores.jpg", ruta: ["despertadores"] },
  { nombre: "Cadenitas", img: "img/cat-cadenitas.jpg", ruta: ["cadenitas"] },
  { nombre: "Esclavas", img: "img/cat-esclavas.jpg", ruta: ["esclavas"] },
  { nombre: "Abridores de Oro", img: "img/cat-abridores-oro.jpg", ruta: ["abridores"] },
  { nombre: "Abridores de Plata 925", img: "img/cat-abridores-plata.jpg", ruta: ["abridores", "plata-925"] },
  { nombre: "Calculadoras", img: "img/cat-calculadoras.jpg", ruta: ["calculadoras"] },
  { nombre: "Radios", img: "img/cat-radios.jpg", ruta: ["radios"] },
];

/* Productos reales (opcional). La clave es la ruta de la categoría.
   Si una ruta no está acá, se muestran productos de ejemplo.
   Ejemplo:
   "relojes-hombre/metalicos": [
     { nombre: "Casio MTP-1302", precio: "$ 85.000", img: "img/productos/mtp-1302.jpg", url: "https://articulo.mercadolibre.com.ar/..." },
   ],
*/
const PRODUCTS = {
  // Abridores: Lili y Plata 925 sin productos por ahora ([] = vacío, no muestra ejemplos)
  "abridores/ch": [
    { nombre: "Modelo 181 · Blanco", img: "img/productos/ch-181-blanco.png", url: "https://articulo.mercadolibre.com.ar/MLA-771814563-abridores-de-oro-18kt-marca-ch-grifa-181-amsterdamarg--_JM?attributes=EARRING_COLOR:QmxhbmNv&quantity=1&picker=true&matt_tool=89488245&ua=9H8kDn1w_MOhYRcfPJp1XSNrqacNL8N-OWRiin0zlSrzeU4" },
    { nombre: "Modelo 181 · Rosa", img: "img/productos/ch-181-rosa.png", url: "https://meli.la/2wN1jWL" },
    { nombre: "Modelo 181 · Celeste", img: "img/productos/ch-181-celeste.png", url: "https://articulo.mercadolibre.com.ar/MLA-771814563-abridores-de-oro-18kt-marca-ch-grifa-181-amsterdamarg--_JM?attributes=EARRING_COLOR:Q2VsZXN0ZQ%3D%3D&quantity=1&picker=true&matt_tool=89488245&ua=9H8kDn1w_MOhYRcfPJp1XSNrqacNL8N-OWRiin0zlSrzeU4" },
    { nombre: "Modelo 194 · Vaquita", img: "img/productos/ch-194-vaquita.png", url: "https://meli.la/2Nzv1jG" },
    { nombre: "Modelo 160 · Osito", img: "img/productos/ch-160-osito.png", url: "https://meli.la/1EP8w34" },
    { nombre: "Modelo 150 · Estrella", img: "img/productos/ch-150-estrella.png", url: "https://meli.la/22azG6j" },
    { nombre: "Modelo 120 · Blanco", img: "img/productos/ch-120-blanco.png", url: "https://articulo.mercadolibre.com.ar/MLA-781698441-abridores-de-oro-18kt-marca-ch-120-amsterdamarg-_JM?attributes=EARRING_COLOR:QmxhbmNv&picker=true&matt_tool=89488245&ua=aSbtzUOu_1c4i_vPiIjrQN_C25n6tCcsEIw4HO50Q-Q1iIE&quantity=1" },
    { nombre: "Modelo 120 · Rosa", img: "img/productos/ch-120-rosa.png", url: "https://articulo.mercadolibre.com.ar/MLA-781698441-abridores-de-oro-18kt-marca-ch-120-amsterdamarg-_JM?attributes=EARRING_COLOR:Um9zYQ%3D%3D&picker=true&matt_tool=89488245&ua=aSbtzUOu_1c4i_vPiIjrQN_C25n6tCcsEIw4HO50Q-Q1iIE&quantity=1" },
    { nombre: "Modelo 120 · Rojo", img: "img/productos/ch-120-rojo.png", url: "https://articulo.mercadolibre.com.ar/MLA-781698441-abridores-de-oro-18kt-marca-ch-120-amsterdamarg-_JM?attributes=EARRING_COLOR:Um9qbw%3D%3D&picker=true&matt_tool=89488245&ua=aSbtzUOu_1c4i_vPiIjrQN_C25n6tCcsEIw4HO50Q-Q1iIE&quantity=1" },
    { nombre: "Modelo 120 · Celeste", img: "img/productos/ch-120-celeste.png", url: "https://articulo.mercadolibre.com.ar/MLA-781698441-abridores-de-oro-18kt-marca-ch-120-amsterdamarg-_JM?attributes=EARRING_COLOR:Q2VsZXN0ZQ%3D%3D&picker=true&matt_tool=89488245&ua=aSbtzUOu_1c4i_vPiIjrQN_C25n6tCcsEIw4HO50Q-Q1iIE&quantity=1" },
  ],
  "abridores/lili": [],
  "abridores/plata-925": [],
};

/* ========================================================= */

const BASE_TITLE = document.title;
const hasMl = () => MERCADO_LIBRE_URL && MERCADO_LIBRE_URL !== "#";

// Links externos
document.querySelectorAll(".ml-link").forEach((a) => {
  if (hasMl()) {
    a.href = MERCADO_LIBRE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  }
});
document.querySelectorAll(".ig-link").forEach((a) => {
  if (INSTAGRAM_URL !== "#") a.href = INSTAGRAM_URL;
});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Utilidades del catálogo ---------- */
const catHash = (ids) => "#/catalogo" + (ids.length ? "/" + ids.join("/") : "");
const cardLabel = (nombre) => nombre.replace(" ", "<br />"); // "Relojes<br />por Marca"
const catCard = (c) =>
  `<a href="${catHash(c.ruta)}" class="cat" style="background-image:url('${c.img}')"><span>${cardLabel(c.nombre)}</span></a>`;

// Devuelve { nodes:[...] } o null si la ruta no existe
function resolve(ids) {
  let list = CATALOG;
  const nodes = [];
  for (const id of ids) {
    const n = (list || []).find((x) => x.id === id);
    if (!n) return null;
    nodes.push(n);
    list = n.hijos;
  }
  return { nodes };
}

function placeholdersFor(node, tag) {
  return Array.from({ length: 8 }, (_, i) => ({
    nombre: `${node.nombre} · Modelo ${i + 1}`,
    precio: "$ 00.000",
    tag,
    ph: true,
  }));
}

function productsFor(node, ids, tag) {
  const key = ids.join("/");
  if (PRODUCTS[key]) return PRODUCTS[key].map((p) => ({ ...p, tag }));  // incluye [] (sin productos)
  if (!node.hijos) return placeholdersFor(node, tag);
  // Reales: todos. Ejemplos ("Modelo N"): solo 4 por subcategoría.
  return node.hijos.flatMap((h) => {
    const list = productsFor(h, [...ids, h.id], h.nombre);
    return list.some((p) => p.ph) ? list.slice(0, 4) : list;
  });
}

/* ---------- Home: tarjetas de categorías ---------- */
document.getElementById("cat-grid").innerHTML = HOME_CARDS.map(catCard).join("");

/* ---------- Vistas: home / catálogo ---------- */
const homeEl = document.getElementById("home");
const catalogEl = document.getElementById("catalog");
const catalogContent = document.getElementById("catalog-content");
let inCatalog = false;

function renderCatalog(ids) {
  const r = resolve(ids);
  const crumb = (label, href) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`);

  if (!r) {
    catalogContent.innerHTML = `
      <nav class="crumbs">${crumb("Inicio", "#inicio")}<i>›</i>${crumb("Catálogo", "#/catalogo")}</nav>
      <h2 class="section-title"><span>No encontramos esa sección</span></h2>
      <p class="catalog__empty"><a class="btn" href="#/catalogo">Ver todo el catálogo</a></p>`;
    document.title = "Catálogo · Amsterdam ARG";
    return;
  }

  const { nodes } = r;
  const node = nodes[nodes.length - 1];
  const title = node ? node.nombre : "Catálogo";

  // Migas de pan
  let crumbs = crumb("Inicio", "#inicio") + "<i>›</i>" + (node ? crumb("Catálogo", "#/catalogo") : crumb("Catálogo"));
  nodes.forEach((n, i) => {
    crumbs += "<i>›</i>" + (i === nodes.length - 1 ? crumb(n.nombre) : crumb(n.nombre, catHash(ids.slice(0, i + 1))));
  });

  let body = "";
  if (!node) {
    // Catálogo completo: mismas tarjetas que la home
    body = `<div class="cat-grid">${CATALOG.map((n) => catCard({ ...n, ruta: [n.id] })).join("")}</div>`;
  } else {
    // Chips: subcategorías del nodo, o sus hermanas si es una hoja
    const parent = nodes[nodes.length - 2];
    const owner = node.hijos ? node : parent;
    const ownerIds = node.hijos ? ids : ids.slice(0, -1);
    let chips = "";
    if (owner && owner.hijos) {
      chips =
        `<div class="chips"><a class="chip${owner === node ? " is-active" : ""}" href="${catHash(ownerIds)}">Ver todo</a>` +
        owner.hijos
          .map((h) => `<a class="chip${h === node ? " is-active" : ""}" href="${catHash([...ownerIds, h.id])}">${h.nombre}</a>`)
          .join("") +
        "</div>";
    }
    const items = productsFor(node, ids, null);
    body =
      chips +
      (items.length === 0
        ? `<p class="catalog__empty">Estamos cargando los modelos de esta sección. ¡Pronto vas a verlos acá!</p>`
        : `<div class="prod-grid">${items
        .map(
          (p) => `
        <article class="prod">
          <div class="prod__img">${
            p.img ? `<img src="${p.img}" alt="${p.nombre}" loading="lazy" />` : "<span>Foto próximamente</span>"
          }</div>
          <div class="prod__info">
            ${p.tag ? `<small>${p.tag}</small>` : ""}
            <h3>${p.nombre}</h3>
            ${p.precio ? `<p class="prod__price">${p.precio}</p>` : ""}
            <a class="btn btn--small" href="${hasMl() ? p.url || MERCADO_LIBRE_URL : "#/catalogo"}" ${hasMl() ? 'target="_blank" rel="noopener"' : ""}title="Comprar en Mercado Libre">Comprar <span aria-hidden="true">→</span></a>
          </div>
        </article>`
        )
        .join("")}</div>`);
  }

  catalogContent.innerHTML = `
    <nav class="crumbs" aria-label="Ruta">${crumbs}</nav>
    <h2 class="section-title"><span>${title}</span></h2>
    ${body}`;
  document.title = `${title} · Amsterdam ARG`;
}

function route() {
  const h = decodeURIComponent(location.hash || "");
  if (h.startsWith("#/catalogo")) {
    const ids = h.slice(2).split("/").slice(1).filter(Boolean);
    renderCatalog(ids);
    homeEl.hidden = true;
    catalogEl.hidden = false;
    catalogEl.classList.remove("view-in");
    void catalogEl.offsetWidth; // reinicia la animación
    catalogEl.classList.add("view-in");
    window.scrollTo({ top: 0, behavior: "instant" });
    inCatalog = true;
  } else {
    const wasCatalog = inCatalog;
    catalogEl.hidden = true;
    homeEl.hidden = false;
    inCatalog = false;
    document.title = BASE_TITLE;
    const target = h.length > 1 ? document.getElementById(h.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior: wasCatalog ? "instant" : "smooth" });
    } else if (wasCatalog) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
}
window.addEventListener("hashchange", route);
route();

/* ---------- Menú lateral con navegación por niveles ---------- */
(() => {
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("drawer-overlay");
  const list = document.getElementById("drawer-list");
  const title = document.getElementById("drawer-title");
  const back = drawer.querySelector(".drawer__back");
  const toggle = document.querySelector(".nav-toggle");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // level = [] (menú) | ["catalogo"] | ["catalogo", "cat", "sub", ...]
  let level = [];
  let busy = false;

  // Con subcategorías: tocar la fila baja al siguiente nivel (no navega). Sin subcategorías: es un link.
  const link = (label, href) => `<li><a class="drawer__item" href="${href}">${label}</a></li>`;
  const drill = (label, key) =>
    `<li><button type="button" class="drawer__item" data-drill="${key}">${label}<i aria-hidden="true">›</i></button></li>`;
  const seeAll = (href) => `<li><a class="drawer__item drawer__item--all" href="${href}">Ver todo</a></li>`;

  function itemsFor(lv) {
    if (lv.length === 0) {
      return [link("Inicio", "#inicio"), drill("Catálogo", "catalogo"), link("Sobre nosotros", "#nosotros"), link("Contacto", "#contacto")].join("");
    }
    const ids = lv.slice(1);
    if (ids.length === 0) {
      return seeAll(catHash([])) + CATALOG.map((c) => (c.hijos ? drill(c.nombre, c.id) : link(c.nombre, catHash([c.id])))).join("");
    }
    const r = resolve(ids);
    if (!r) return "";
    const node = r.nodes[r.nodes.length - 1];
    return seeAll(catHash(ids)) + (node.hijos || [])
      .map((h) => {
        const p = [...ids, h.id];
        return h.hijos ? drill(h.nombre, p.join("/")) : link(h.nombre, catHash(p));
      })
      .join("");
  }

  function titleFor(lv) {
    if (lv.length === 0) return "Menú";
    if (lv.length === 1) return "Catálogo";
    const r = resolve(lv.slice(1));
    return r ? r.nodes[r.nodes.length - 1].nombre : "Catálogo";
  }

  function paint() {
    list.innerHTML = itemsFor(level);
    title.textContent = titleFor(level);
    back.hidden = level.length === 0;
  }

  // Cambia de nivel con efecto: la lista sale y la nueva entra
  function goTo(newLevel, dir) {
    if (busy) return;
    busy = true;
    const out = list.animate(
      [{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: `translateX(${-dir * 28}px)` }],
      { duration: reduce ? 0 : 150, easing: "ease-in", fill: "forwards" }
    );
    out.onfinish = () => {
      level = newLevel;
      paint();
      out.cancel();
      const inn = list.animate(
        [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: "translateX(0)" }],
        { duration: reduce ? 0 : 220, easing: "ease-out" }
      );
      inn.onfinish = () => (busy = false);
    };
  }

  function open(startLevel) {
    level = startLevel || [];
    paint();
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    drawer.querySelector(".drawer__close").focus();
  }
  function close() {
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  toggle.addEventListener("click", () => open([]));
  document.querySelectorAll("[data-open-drawer]").forEach((b) =>
    b.addEventListener("click", () => open(["catalogo"]))
  );
  overlay.addEventListener("click", close);
  drawer.querySelector(".drawer__close").addEventListener("click", close);
  back.addEventListener("click", () => goTo(level.slice(0, -1), -1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      close();
      toggle.focus();
    }
  });
  list.addEventListener("click", (e) => {
    const drillBtn = e.target.closest("[data-drill]");
    if (drillBtn) {
      const key = drillBtn.dataset.drill;
      goTo(key === "catalogo" ? ["catalogo"] : ["catalogo", ...key.split("/")], 1);
      return;
    }
    if (e.target.closest("a")) close(); // navega y cierra
  });
  drawer.querySelector(".drawer__foot").addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });
})();

/* ---------- Panel de catálogo en compu (se abre con hover o click) ---------- */
(() => {
  const header = document.querySelector(".header");
  const mega = document.getElementById("mega");
  const toggle = document.getElementById("mega-toggle");
  const list = document.getElementById("mega-list");
  const img = document.getElementById("mega-img");
  let closeTimer;

  // Las filas con hijos se despliegan con hover o click y no navegan (para eso está "Ver todo"); el resto son links
  // Foto de cada fila: la de su tarjeta en la home; si no tiene, la de su categoría padre
  const imgFor = (path, parentImg, n) => {
    const card = HOME_CARDS.find((c) => c.ruta.join("/") === path.join("/"));
    return (card && card.img) || n.img || parentImg || "";
  };
  const rows = (nodes, ids, parentImg = "") =>
    nodes
      .map((n) => {
        const path = [...ids, n.id];
        const im = imgFor(path, parentImg, n);
        if (!n.hijos) return `<li data-img="${im}"><a class="mega__row" href="${catHash(path)}">${n.nombre}</a></li>`;
        return `<li class="mega__node" data-img="${im}">
          <button type="button" class="mega__row" aria-expanded="false">${n.nombre}<i aria-hidden="true">+</i></button>
          <div class="mega__sub"><ul><li data-img="${im}"><a class="mega__row mega__row--all" href="${catHash(path)}">Ver todo</a></li>${rows(n.hijos, path, im)}</ul></div>
        </li>`;
      })
      .join("");
  list.innerHTML = rows(CATALOG, []);

  const open = () => {
    clearTimeout(closeTimer);
    mega.classList.add("is-open");
    header.classList.add("has-mega");
    toggle.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    clearTimeout(closeTimer);
    mega.classList.remove("is-open");
    header.classList.remove("has-mega");
    toggle.setAttribute("aria-expanded", "false");
  };
  // Pequeño retraso para que no se cierre al cruzar del header al panel
  const closeSoon = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(close, 180);
  };

  const setNode = (li, on) => {
    li.classList.toggle("is-open", on);
    li.querySelector(":scope > .mega__row").setAttribute("aria-expanded", String(on));
  };
  const closeNode = (li) => [li, ...li.querySelectorAll(".mega__node.is-open")].forEach((x) => setNode(x, false));
  // Marca la fila como actual: cierra las hermanas, despliega la suya y cambia la foto
  const showRow = (li) => {
    li.parentElement.querySelectorAll(":scope > .mega__node.is-open").forEach((o) => o !== li && closeNode(o));
    if (li.classList.contains("mega__node")) setNode(li, true);
    if (li.dataset.img && !img.src.endsWith(li.dataset.img)) img.src = li.dataset.img;
  };

  toggle.addEventListener("mouseenter", open);
  // Click en "Catálogo": despliega el panel. Con mouse nunca lo cierra (el hover ya lo abrió);
  // con touch o teclado, un segundo toque lo cierra.
  let wasOpen = false; // estado antes del toque, que también dispara mouseenter
  toggle.addEventListener("pointerdown", () => (wasOpen = mega.classList.contains("is-open")));
  toggle.addEventListener("click", (e) => {
    if (e.detail === 0) wasOpen = mega.classList.contains("is-open"); // teclado
    if (wasOpen && e.pointerType !== "mouse") close();
    else open();
  });
  document.addEventListener("pointerdown", (e) => !header.contains(e.target) && close());
  header.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  header.addEventListener("mouseleave", closeSoon);
  // Al pasar por otro item del menú, se cierra
  document.querySelectorAll(".nav > a:not(#mega-toggle), .logo, .header__cart").forEach((el) => el.addEventListener("mouseenter", close));

  // Hover en una fila: abre su submenú y cierra los hermanos abiertos
  // Al cerrarse una hermana las filas se corren: si el mouse casi no se movió desde
  // el último despliegue, la fila que quedó debajo no cuenta como hover.
  let nodeTimer;
  let pos = { x: 0, y: 0 };
  let anchor = null;
  list.addEventListener("mousemove", (e) => (pos = { x: e.clientX, y: e.clientY }));
  list.addEventListener("mouseover", (e) => {
    const row = e.target.closest(".mega__row");
    if (!row) return;
    if (anchor && Math.hypot(e.clientX - anchor.x, e.clientY - anchor.y) < 8) return;
    clearTimeout(nodeTimer);
    // pequeño retraso para no abrir/cerrar al cruzar filas rápido
    nodeTimer = setTimeout(() => {
      anchor = pos;
      showRow(row.parentElement);
    }, 110);
  });
  list.addEventListener("mouseleave", () => {
    clearTimeout(nodeTimer);
    anchor = null;
  });

  list.addEventListener("click", (e) => {
    if (e.target.closest("a")) return close(); // navega y cierra
    const row = e.target.closest(".mega__row");
    if (!row) return;
    clearTimeout(nodeTimer);
    anchor = { x: e.clientX, y: e.clientY };
    const li = row.parentElement;
    if (e.pointerType !== "mouse" && li.classList.contains("is-open")) closeNode(li);
    else showRow(li);
  });
  mega.querySelector(".mega__feature").addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mega.classList.contains("is-open")) {
      close();
      toggle.blur();
    }
  });
  window.addEventListener("hashchange", close);
})();

/* ---------- Header transparente (compu): sólido al hacer scroll o fuera de la home ---------- */
(() => {
  const header = document.querySelector(".header");
  const update = () => header.classList.toggle("is-solid", inCatalog || window.scrollY > 40);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("hashchange", update);
  update();
})();

/* "Leer más" de cuidado */
document.querySelectorAll("[data-open]").forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const el = document.getElementById(btn.dataset.open);
    el.hidden = false;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  })
);

/* ---------- Carruseles ---------- */
function onSwipe(el, onLeft, onRight) {
  let x0 = null;
  el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  el.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) (dx < 0 ? onLeft : onRight)();
    x0 = null;
  });
}

function makeDots(container, count, onClick) {
  container.innerHTML = "";
  return Array.from({ length: count }, (_, i) => {
    const b = document.createElement("button");
    b.className = "dot";
    b.setAttribute("aria-label", `Ir a ${i + 1}`);
    b.addEventListener("click", () => onClick(i));
    container.appendChild(b);
    return b;
  });
}

// Reseñas
(() => {
  const track = document.getElementById("reviews-track");
  const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);
  track.innerHTML = REVIEWS.map(
    (r) => `
    <article class="review">
      <div class="review__card">
        ${r.avatar ? `<img class="review__avatar" src="${r.avatar}" alt="" loading="lazy" />` : ""}
        <div>
          <div class="review__stars" aria-label="${r.estrellas} de 5 estrellas">${stars(r.estrellas)}</div>
          <p class="review__text">“${r.texto}”</p>
        </div>
      </div>
      ${r.foto ? `<img class="review__photo" src="${r.foto}" alt="Producto comprado" loading="lazy" />` : ""}
    </article>`
  ).join("");

  const viewport = document.querySelector(".carousel__viewport");
  const items = [...track.children];
  const dotsBox = document.querySelector(".reviews__dots");
  let page = 0;
  let dots = [];

  const perView = () => (window.innerWidth >= 1000 ? 3 : window.innerWidth >= 680 ? 2 : 1);
  const pages = () => Math.max(1, Math.ceil(items.length / perView()));

  function layout() {
    const pv = perView();
    items.forEach((it) => (it.style.flex = `0 0 ${100 / pv}%`));
    dots = makeDots(dotsBox, pages(), go);
    go(Math.min(page, pages() - 1));
  }
  function go(n) {
    page = (n + pages()) % pages();
    const offset = Math.min(page * perView(), Math.max(0, items.length - perView()));
    track.style.transform = `translateX(-${(offset * 100) / perView()}%)`;
    dots.forEach((d, k) => d.classList.toggle("is-active", k === page));
  }
  document.querySelector(".carousel__arrow--prev").addEventListener("click", () => go(page - 1));
  document.querySelector(".carousel__arrow--next").addEventListener("click", () => go(page + 1));
  onSwipe(viewport, () => go(page + 1), () => go(page - 1));
  window.addEventListener("resize", layout);
  layout();
})();
