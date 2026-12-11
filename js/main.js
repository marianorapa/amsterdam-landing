/* =========================================================
   CONFIGURACIÓN: editá solo esta parte
   ========================================================= */

// TODO: link de la tienda de Mercado Libre (se aplica a todos los botones de compra)
const MERCADO_LIBRE_URL = "https://www.mercadolibre.com.ar/tienda/amsterdamarg";

// TODO: link de Instagram, ej. "https://instagram.com/amsterdam.arg"
const INSTAGRAM_URL = "https://www.instagram.com/amsterdamarg/";

// Reseñas: agregá o quitá objetos y el carrusel se arma solo.
// foto = foto del producto, avatar = foto de la persona (opcional)
const REVIEWS = [
  { nombre: "Clienta", estrellas: 5, texto: "Hermosa mi compra, excelente atención y llegó en tiempo y forma.", avatar: "img/avatar-1.jpg", foto: "img/review-1.jpg" },
  { nombre: "Clienta", estrellas: 5, texto: "Todo perfecto! Super recomendable.", avatar: "img/avatar-2.jpg", foto: "img/review-2.jpg" },
  { nombre: "Clienta", estrellas: 5, texto: "Muy buena calidad y una atención increíble.", avatar: "img/avatar-3.jpg", foto: "img/review-3.jpg" },
];

/* ========================================================= */

// Links externos
document.querySelectorAll(".ml-link").forEach((a) => {
  if (MERCADO_LIBRE_URL !== "#") {
    a.href = MERCADO_LIBRE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  }
});
document.querySelectorAll(".ig-link").forEach((a) => {
  if (INSTAGRAM_URL !== "#") a.href = INSTAGRAM_URL;
});
document.getElementById("year").textContent = new Date().getFullYear();

// Menú mobile
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// "Leer más" de cuidado
document.querySelectorAll("[data-open]").forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const el = document.getElementById(btn.dataset.open);
    el.hidden = false;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  })
);

// Swipe helper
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

// ---------- Hero carousel ----------
(() => {
  const hero = document.querySelector(".hero");
  const slides = [...hero.querySelectorAll(".hero__slide")];
  let i = 0;
  let timer;
  const dots = makeDots(hero.querySelector(".hero__dots"), slides.length, (n) => go(n, true));
  function go(n, user) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 6000);
  }
  onSwipe(hero, () => go(i + 1, true), () => go(i - 1, true));
  go(0);
  restart();
})();

// ---------- Reviews carousel ----------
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
