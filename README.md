# Amsterdam ARG · Landing

Landing estática (HTML/CSS/JS, sin build) publicada con GitHub Pages.

## Cómo editar

| Qué | Dónde |
|---|---|
| Link de Mercado Libre (todos los botones de compra y categorías) | `js/main.js` → `MERCADO_LIBRE_URL` |
| Link de Instagram | `js/main.js` → `INSTAGRAM_URL` |
| Reseñas (agregar/quitar) | `js/main.js` → array `REVIEWS` |
| Logo | `index.html`, bloque marcado `LOGO` (header y footer): subir `img/logo.png` y reemplazar el texto por `<img>` |
| Fotos | Reemplazar los archivos en `img/` **con el mismo nombre** (ver lista abajo) |
| Textos | `index.html` |

## Fotos (placeholders a reemplazar)

- Hero (1600×700 aprox): `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
- Categorías (cuadradas, 600×600): `cat-relojes-marca.jpg`, `cat-relojes-hombre.jpg`, `cat-relojes-mujer.jpg`, `cat-despertadores.jpg`, `cat-cadenitas.jpg`, `cat-esclavas.jpg`, `cat-abridores-marca.jpg`, `cat-abridores-plata.jpg`, `cat-calculadoras.jpg`, `cat-radios.jpg`
- Promos (900×560): `promo-recien-nacidos.jpg`, `promo-cuidado.jpg`
- Reseñas: `review-1..3.jpg` (producto), `avatar-1..3.jpg` (persona)

## Pendiente

- [x] URL de la tienda de Mercado Libre (cargada)
- [x] Usuario de Instagram (cargado)
- [ ] Logo
- [ ] Datos de contacto (WhatsApp / mail), si se quieren mostrar
- [ ] Fotos reales
- [ ] Links por categoría en Mercado Libre (opcional; hoy todas van a la tienda)
