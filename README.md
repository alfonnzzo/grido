# Grido — sitio web (concepto)

Rediseño completo del sitio de una heladería: cinco páginas, navegación sin recargas,
promoción con cuenta regresiva en vivo y animaciones de aparición al hacer scroll.
Construido con React + Vite, sin frameworks de CSS ni librerías de UI: todos los
estilos, las animaciones y hasta la ilustración del helado son propios.

> **Ejercicio académico.** Proyecto personal de práctica, sin relación ni respaldo
> de Grido S.A. Se usa el nombre y la identidad de la marca solo como referencia de
> diseño. Precios, promociones y sucursales son datos de ejemplo.

## Qué incluye

| Página          | Ruta            | Contenido                                                  |
| --------------- | --------------- | ---------------------------------------------------------- |
| Inicio          | `/`             | Hero, promo con contador, features y productos destacados  |
| Productos       | `/productos`    | Catálogo con filtros por categoría                          |
| Promociones     | `/promociones`  | Ofertas vigentes                                            |
| Sucursales      | `/sucursales`   | Listado de locales                                          |
| Contacto        | `/contacto`     | Formulario de contacto                                      |

## Detalles técnicos

- **SPA con React Router 7** — navegación instantánea entre páginas, con scroll al
  tope en cada cambio de ruta.
- **`useCountdown`** — hook propio: cuenta regresiva al segundo, con limpieza del
  intervalo al desmontar para no dejar timers colgados.
- **`proximoMartes`** — la promo 2x1 es semanal, así que la fecha límite se calcula
  sola en cada carga. El contador nunca queda vencido. Cubierto con tests.
- **`Reveal`** — animación de entrada con `IntersectionObserver`, que se desconecta
  después de disparar. Si el navegador no lo soporta, el contenido igual se muestra.
- **Accesibilidad** — `aria-label` en secciones y contador, textos alternativos en
  los íconos, y un `<main>` identificable para saltar la navegación.
- **SEO** — microdatos de [schema.org](https://schema.org) (`Product`, `Offer`) para
  que los buscadores entiendan productos y precios.
- **CSS propio** — sin Tailwind ni Bootstrap: grid, gradientes y transiciones a mano.

## Correrlo local

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm test         # tests de la fecha de la promo
npm run build    # build de producción en dist/
npm run lint
```

## Stack

React 19 · Vite 8 · React Router 7 · JavaScript · CSS

---

Hecho por [Alfonso Zagaña](https://github.com/alfonnzzo) — Formosa, Argentina.
