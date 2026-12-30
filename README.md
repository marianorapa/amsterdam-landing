# Amsterdam ARG · Landing

Landing estática (HTML/CSS/JS, sin build) publicada con GitHub Pages.

## Cómo editar

| Qué | Dónde |
|---|---|
| Link de Mercado Libre (todos los botones de compra y categorías) | `js/main.js` → `MERCADO_LIBRE_URL` |
| Link de Instagram | `js/main.js` → `INSTAGRAM_URL` |
| Categorías y subcategorías (menú, tarjetas y catálogo) | `js/main.js` → objeto `CATALOG` (se pueden anidar niveles con `hijos`) |
| Productos reales por subcategoría | `js/main.js` → objeto `PRODUCTS` (clave = ruta, ej. `relojes/hombre`); sin cargar, se muestran productos de ejemplo |
| Reseñas (agregar/quitar) | `js/main.js` → array `REVIEWS` |
| Logo | reemplazar `img/logo.png` (se usa en header y footer) |
| Fotos | Reemplazar los archivos en `img/` **con el mismo nombre** (ver lista abajo) |
| Textos | `index.html` |

## Fotos (placeholders a reemplazar)

- Hero (3 fotos fijas): `hero-tressa.jpg`, `hero-mistral.jpg` (la grande), `hero-familia.jpg`
- Categorías (cuadradas, 600×600): `cat-relojes-marca.jpg`, `cat-relojes-hombre.jpg`, `cat-relojes-mujer.jpg`, `cat-despertadores.jpg`, `cat-cadenitas.jpg`, `cat-esclavas.jpg`, `cat-abridores-oro.jpg`, `cat-abridores-plata.jpg`, `cat-calculadoras.jpg`, `cat-radios.jpg`
- Promos (900×560): `promo-recien-nacidos.jpg`, `promo-cuidado.jpg`
- Reseñas: `review-1..3.jpg` (producto), `avatar-1..3.jpg` (persona)

## Pendiente

- [x] URL de la tienda de Mercado Libre (cargada)
- [x] Usuario de Instagram (cargado)
- [x] Logo (cargado)
- [ ] Datos de contacto (WhatsApp / mail), si se quieren mostrar
- [ ] Fotos reales
- [ ] Links por categoría en Mercado Libre (opcional; hoy todas van a la tienda)

## Navegación

Todo es una sola página sin recargar. En celular, el menú lateral (hamburguesa) baja por niveles: Catálogo > Categoría > Subcategoría. En compu, "Catálogo" abre un panel con las categorías en acordeón (+ / ×) y una foto a la derecha. Lo que tiene submenú se despliega y no navega; para ver la categoría completa está "Ver todo". Cada pantalla tiene su link propio, por ejemplo `#/catalogo/relojes-hombre/digitales`, y el botón "atrás" del navegador funciona.
