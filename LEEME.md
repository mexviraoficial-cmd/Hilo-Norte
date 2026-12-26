# Hilo Norte · tienda de ropa de ejemplo

Página de muestra (tienda, productos y precios ficticios), sin librerías.

## Carpetas
- `index.html`: la página (textos y secciones).
- `css/estilos.css`: colores, letras y diseño. Las letras están en `css/fonts/`.
- `js/datos.js`: **lo que cambia el negocio**: datos, horario, promoción, categorías y catálogo.
- `js/app.js`: el funcionamiento (tienda, filtros, carrito, WhatsApp). Normalmente no hay que tocarlo.
- `img/`: fotos (`productos/`, `categorias/`, `fotos/`) y logo (`logo/`).
- `favicon.ico`: ícono de la pestaña.

## Cómo cambiar los datos
Casi todo está en `js/datos.js`:
- **Datos del negocio:** busca `const DATOS` y llena lo que tengas (WhatsApp, dirección, ciudad, redes, mapa…). Lo que quede vacío se sigue viendo como `[MARCADOR]`.
- **Tienda real:** cambia `const MUESTRA` a `false` para que la dirección y el horario salgan en los datos para Google.
- **Horario:** busca `const HORARIO`. Con él se llenan la tabla, el "Abierto hoy" y los datos para Google.
- **Promoción:** busca `const PROMO`. Es la prenda cuya segunda pieza sale a mitad de precio; el carrito hace el descuento. Si la dejas vacía, quita también el bloque de promoción de Inicio en `index.html`.
- **Categorías:** busca `const CATS`.
- **Catálogo:** busca `const P = [` (nombre, categoría, para quién, tallas y precio).

En `index.html`:
- **Nombre, título y descripción para Google:** están al principio del archivo. Cambia ahí también la ciudad y la dirección web si usas otro dominio.
- **Reseñas, marcas y redes:** se quitaron porque la tienda es ficticia. Con un negocio real se agregan con datos verdaderos.

## Fotos
- Productos: `img/productos/<nombre-del-producto>.webp` (o `.jpg`). Si falta, se muestra un ícono.
- Fachada: guarda la foto en `img/fotos/fachada.webp` y en la sección Contacto de `index.html` cambia `data-foto="fotos/nosotros"` y su `data-alt` por `data-foto="fotos/fachada" data-alt="Fachada de la tienda"`.
- Al compartir el enlace: `img/fotos/compartir.jpg` (1200 x 630).

Fotos de muestra de [Pexels](https://www.pexels.com) (licencia libre de Pexels).
Letras Cormorant Garamond y Jost (licencia SIL OFL), guardadas en `css/fonts/`.
