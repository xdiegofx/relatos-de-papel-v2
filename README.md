# Relatos de Papel · Front-end

Front-end de la librería online **Relatos de Papel**, proyecto transversal del Máster de UNIR.
Actividad 1 de la asignatura Desarrollo Web Full Stack.

Aplicación de página única (SPA) hecha con **React 19**, **React Router** y **Vite**.
Los datos de los libros son de prueba (*mocks*) y no hay *back-end* ni inicio de sesión: la aplicación se usa de forma anónima.

- **Despliegue:** _(pega aquí la URL de Vercel)_

## Cómo ejecutarlo en local

Requisito: [Node.js](https://nodejs.org) LTS (incluye npm).

```bash
npm install      # instala las dependencias
npm run dev      # arranca el servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en dist/
npm run lint     # revisa el código con ESLint
```

## Funcionalidad

| Vista | Ruta | Qué hace |
|---|---|---|
| Acceso (*landing*) | `/` | Presentación. Si el usuario no hace nada, a los 5 s redirige al catálogo. Un clic o una tecla cancelan la redirección. |
| Página principal | `/home` | Catálogo con buscador por título (ignora tildes y mayúsculas) y filtro por categoría. Al hacer clic en un libro se abre su detalle. |
| Recomendados | `/recommended` | Cuatro libros elegidos al azar. |
| Libro | `/book/:id` | Detalle del libro y botón «Añadir al carrito». |
| Checkout | `/checkout` | Resumen del pedido. Al pagar: muestra una alerta, vacía el carrito y vuelve a la página principal, en ese orden. |
| — | `*` | Cualquier ruta desconocida redirige a `/`. |

El **carrito** es un panel desplegable disponible desde la barra de navegación en todas las vistas (también en móvil). Permite cambiar cantidades, eliminar libros, vaciarlo o ir al checkout. Se guarda en `localStorage`, así que no se pierde al recargar.

## Estructura

```
src/
├── components/      Componentes reutilizables (cada uno con su JSX y su CSS)
├── pages/           Una carpeta por vista
├── router/          Definición de rutas (AppRouter)
├── context/         Estado global del carrito (Context API)
├── hooks/           Custom hooks
├── utils/           Funciones auxiliares
└── datosBooks/      Datos de prueba de los libros
```

## Componentes

**Vistas (`pages/`)**

| Componente | Descripción |
|---|---|
| `LandingPage` | Vista de acceso con redirección automática. |
| `HomePage` | Catálogo con búsqueda y filtro. |
| `RecommendedPage` | Selección aleatoria de libros. |
| `BookDetailPage` | Detalle de un libro. |
| `CheckoutPage` | Resumen y pago simulado. |

**Reutilizables (`components/`)**

| Componente | Descripción |
|---|---|
| `Layout` | Estructura común: barra, contenido (`<Outlet />`) y pie. |
| `MainNavbar` | Barra de navegación con enlaces y botón del carrito. |
| `CartDrawer` | Panel desplegable del carrito. |
| `CartItem` | Fila de un libro en el carrito, con controles de cantidad. Tiene una variante compacta para el panel. |
| `BookCard` | Tarjeta de un libro en el catálogo y en recomendados. |
| `SearchBar` | Buscador y filtro de categoría (componente controlado). |
| `LandingHero` | Contenido principal de la *landing*. |
| `Footer` | Pie de página. |

Además: `App`, `AppRouter` (rutas) y `CartProvider` (proveedor del contexto).

## Enrutado

Se usa **React Router** con `BrowserRouter`, `Routes` y `Route`. Las vistas con barra y pie comparten un **layout** mediante una ruta padre sin `path` y `<Outlet />`. La ruta `*` redirige con `<Navigate>`.
Para navegar se usan `<Link>`, `<NavLink>` (marca el enlace activo) y `useNavigate()` (redirecciones desde código).

## Hooks

| Hook | Dónde | Para qué |
|---|---|---|
| `useState` | `LandingPage`, `HomePage`, `RecommendedPage`, `MainNavbar`, `useLocalStorage` | Estado local: filtros, carrito abierto/cerrado, redirección activa… |
| `useEffect` | `LandingPage` | Temporizador de 5 s con limpieza (`clearTimeout`). |
| | `RecommendedPage` | Elegir los libros recomendados al montar. |
| | `useLocalStorage` | Guardar el carrito cada vez que cambia. |
| `useContext` | `useCart` | Leer el contexto del carrito. |
| `useMemo` | `HomePage`, `CartContext` | Evitar recalcular la lista filtrada y los totales. |
| `useCallback` | `CartContext`, `useBooks` | Mantener estables las funciones del contexto. |
| `useNavigate`, `useParams`, `useLocation` | Vistas y barra | Hooks de React Router. |

### Custom hooks

- **`useCart`**: da acceso al carrito desde cualquier componente y lanza un error claro si se usa fuera de `CartProvider`.
- **`useBooks`**: encapsula el acceso a los datos (`getBookById`, `getRandomBooks`). Cuando exista *back-end*, solo cambiará este hook.
- **`useLocalStorage`**: funciona como `useState`, pero guarda el valor en `localStorage`. Lo usa el carrito para no perderse al recargar.

## Estilos y metodología BEM

Cada componente tiene su propio archivo CSS con un **bloque** BEM del mismo nombre. Se usa Bootstrap para la rejilla y los botones, y BEM para los estilos propios.

- Bloque: `.book-card`, `.cart-item`, `.search-bar`, `.main-navbar`…
- Elemento: `.book-card__title`, `.cart-item__qty-btn`…
- Modificador: `.main-navbar__link--active`, `.cart-item--compact`, `.cart-drawer--open`

Algunos estilos destacables:
- `cart-drawer`: panel que entra desde la derecha con `transform` y `transition`.
- `book-card`: portada con `aspect-ratio: 2 / 3` y elevación al pasar el ratón.
- `book-card__desc`: descripción recortada a 3 líneas con `-webkit-line-clamp`.

## Despliegue en Vercel

El archivo `vercel.json` redirige todas las rutas a `index.html`. Sin él, recargar `/home` o `/book/LB-001` en Vercel daría un error 404, porque esas rutas solo existen en React Router.

## Decisiones de diseño

| Decisión | Motivo |
|---|---|
| **Carrito global con Context API** (`CartProvider` + `useCart`) | El carrito se usa en la barra, el panel desplegable, el detalle y el checkout. Con un contexto se evita pasar *props* por muchos niveles. |
| **Contexto en un archivo aparte** (`CartContextObject.js`) | El archivo del proveedor solo exporta componentes, como pide Fast Refresh de Vite, y ESLint no da errores. |
| **`useCallback` y `useMemo` en el contexto** | Las funciones y los totales no cambian en cada render, así que los componentes que usan el carrito no se vuelven a pintar sin necesidad. |
| **Persistencia con `useLocalStorage`** | Sin ella el carrito se vaciaba al recargar. Se hizo como *hook* reutilizable, con `try/catch` para que la app siga funcionando si los datos guardados están dañados o `localStorage` no está disponible. |
| **Acceso a datos en `useBooks`** | Las vistas no leen el archivo de datos directamente. Cuando exista *back-end*, solo cambiará este hook. |
| **Componente `BookCard`** | La tarjeta de libro se repetía en el catálogo y en recomendados. Portada, título y botón llevan al detalle. |
| **Componente `CartItem` con variante compacta** | La misma fila sirve para el panel del carrito y para el checkout; el modificador BEM `cart-item--compact` ajusta el tamaño. Incluye botones **− / +**; con 1 unidad, «−» elimina el libro. |
| **`SearchBar` como componente controlado** | No guarda estado propio: `HomePage` es la dueña de los filtros y se los pasa por *props*. Así la lógica de filtrado está en un solo sitio. |
| **Búsqueda sin tildes ni mayúsculas** (`normalizeText`) | Con `normalize("NFD")` se separan las tildes y se eliminan, de modo que «cafe» encuentra «Café a Medianoche». |
| **Redirección de la *landing* cancelable** | El temporizador de 5 s se cancela con un clic, una tecla o un toque, que es lo que el enunciado entiende por «realizar una acción». Mover el ratón o desplazarse no la cancela. El `useEffect` limpia el temporizador al salir. |
| **Carrito visible en móvil** | El botón del carrito está fuera del menú colapsable de Bootstrap, para que se vea en todas las pantallas. |
| **Bootstrap + BEM** | Bootstrap aporta la rejilla y los botones; los estilos propios van en un archivo CSS por componente, con clases BEM y sin selectores anidados sobre clases de Bootstrap. |
| **Ruta comodín (`*`)** | Cualquier dirección desconocida redirige a la *landing* en lugar de mostrar una página en blanco. |
| **`vercel.json`** | Vercel debe servir `index.html` en todas las rutas para que React Router funcione al recargar. |

## Pruebas realizadas

Además de pruebas manuales en el navegador, se ejecutaron `npm run lint` (sin errores), `npm run build` (compila correctamente) y `npm audit` (0 vulnerabilidades).

| # | Prueba | Resultado esperado | Resultado |
|---|---|---|---|
| 1 | Abrir `/` y no hacer nada | Redirige a `/home` a los 5 s | ✅ |
| 2 | Abrir `/` y hacer clic en la página | Desaparece el aviso y no redirige | ✅ |
| 3 | Botón «Explorar catálogo» | Va a `/home` | ✅ |
| 4 | Buscar «cafe», «CAFÉ» y «  medianoche » | 1 resultado: *Café a Medianoche* | ✅ |
| 5 | Buscar «zzz» | Mensaje «No se encontraron libros para «zzz».» | ✅ |
| 6 | Filtrar por categoría «Fantasía» | 4 libros | ✅ |
| 7 | Pulsar «Limpiar» | Vuelven los 20 libros; el botón se desactiva sin filtros | ✅ |
| 8 | Clic en la portada o el título de un libro | Abre `/book/:id` | ✅ |
| 9 | Abrir `/book/NO-EXISTE` | Mensaje «No se encontró el libro» y enlace al catálogo | ✅ |
| 10 | Añadir un libro dos veces | Contador «Carrito (2)» | ✅ |
| 11 | «+» y «−» en el carrito | Cambian cantidad, contador y total | ✅ |
| 12 | «−» con 1 unidad | El libro sale del carrito | ✅ |
| 13 | Recargar con libros en el carrito | El carrito se conserva | ✅ |
| 14 | Datos dañados en `localStorage` | La app arranca con el carrito vacío, sin errores | ✅ |
| 15 | Pagar en `/checkout` | Alerta → carrito vacío → `/home`, en ese orden | ✅ |
| 16 | Ruta desconocida (`/no-existe`) | Redirige a `/` | ✅ |
| 17 | Ventana de móvil (390 px) | Botón del carrito visible y panel funcional | ✅ |
| 18 | Consola del navegador durante las pruebas | Sin errores de la aplicación | ✅ |
| 19 | Recargar `/home` en Vercel | Carga sin error 404 | _(comprobar tras desplegar)_ |
