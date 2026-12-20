# SmallClick — sitio web

- `index.html` — página principal (no hace falta editarla).
- `privacy.html` — aviso de privacidad (llena el bloque LEGAL al final).
- `config.js` — lo único que editas: precios, fecha límite, Stripe, WhatsApp, portafolio.
- `portfolio/` — capturas de tus trabajos (computadora + celular).

## Páginas del sitio (una por producto)

| Página | Archivo | Qué es |
|---|---|---|
| Inicio | `index.html` | Portada con la **Agenda digital**, tarjetas de los 3 productos, más servicios, reseñas y contacto |
| Agenda digital | `agenda/index.html` | Página de venta de la agenda |
| Tarjeta digital | `tarjeta/index.html` + `tarjeta/tarjeta.js` | Página de venta de la tarjeta ($49 al mes, gratis en Premium) |
| Páginas web | `web/index.html` | Todo lo de páginas web: trabajos, cómo funciona, precios, cupón y preguntas |

- **Pestañas de productos** (`productos.css`): van arriba, dentro del encabezado de todas las páginas, y siempre se ven, también en celular. La de la página actual se marca sola.
- **Estilos y código compartidos:** el Inicio y Páginas web usan los mismos archivos `sitio.css` y `sitio.js`. Si una sección no existe en una página, su código no hace nada.
- **Carpetas:** `web/` lleva `data-raiz="../"` para que las imágenes de `config.js` (portafolio, logos) se encuentren desde su carpeta.
- **Agenda y Tarjeta** usan `agenda/agenda.css`.
