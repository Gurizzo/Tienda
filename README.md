# Tienda

Tienda online hecha con React: login, registro, catálogo de productos con buscador y carrito de compras que calcula subtotal, IVA (22 %) y total.

## Demo

Las dos versiones recorren las mismas pantallas: Login, lista de productos, buscador, carrito y Registro. Así se puede comparar cómo era sin IA y cómo quedó con IA.

> **Los datos son simulados.** La API original ya no existe, así que para grabar se interceptaron en el navegador las llamadas a la API y se devolvieron productos inventados. El código de las dos versiones no se cambió para esto.

### Sin IA (2020, Create React App)

![Demo de la versión original sin IA](docs/demo-sin-ia.gif)

Descarga: [build estático de la versión original](https://github.com/Gurizzo/Tienda/releases/download/sin-ia/tienda-sin-ia-build.zip) · [Release `sin-ia`](https://github.com/Gurizzo/Tienda/releases/tag/sin-ia)

### Con IA (2026, Vite)

![Demo de la versión actual con IA](docs/demo.gif)

Descarga: [build estático de la versión actual](https://github.com/Gurizzo/Tienda/releases/download/v1.0.0/tienda-v1.0.0-build.zip) · [Release `v1.0.0`](https://github.com/Gurizzo/Tienda/releases/tag/v1.0.0)

Los dos `.zip` traen el build estático: hay que servirlo con un servidor web que devuelva `index.html` para cualquier ruta (por ejemplo `/Registro`).

## Qué es y en qué contexto se hizo

Es un trabajo de un **taller de front end** que hice con un compañero en **febrero y marzo de 2020**. Es el front end de una tienda que consume una API REST con usuarios (registro y login) y productos.

## Temas que trabaja

| Tema | Dónde se ve |
|---|---|
| Componentes de clase con `state` y `props` | `src/Component/productos/index.jsx` (`ProductList`), `Producto.jsx`, `Carrito/index.jsx` |
| Ciclo de vida: carga de datos al montar | `componentDidMount` en `src/Component/productos/index.jsx` |
| Rutas con React Router 5 (`BrowserRouter`, `Switch`, `Route`) | `src/App.jsx`: `/`, `/Registro` y `/ProductList` |
| Consumo de una API REST con `fetch` y `async`/`await` (POST con JSON y GET) | `src/Component/Service/Services.js`: `login`, `signUp` y `getProducts` |
| Formularios controlados y validaciones | `src/Component/Login/Login.jsx` y `src/Component/Registro/Registro.jsx`: campos atados al estado, `required`, `type="email"` y mensajes según el código HTTP de la respuesta |
| Comunicación de hijo a padre con callbacks | `onShopClick` (de `Producto` a `ProductList`) y `onDeleteItemClick` (de `Carrito` a `ProductList`) |
| Estado elevado: el carrito vive en el componente padre | `cart` en el estado de `ProductList`, que se pasa a `Carrito` por `props` |
| Lógica separada de la vista en funciones puras | `src/Util/Util.js`: filtrar por nombre, agregar al carrito (suma cantidades si el producto ya está), eliminar y calcular cantidad y total |
| Búsqueda en vivo sobre una lista | Campo "Buscar..." en `ProductList` con `filterProductsByName` |
| Renderizado condicional | Spinner mientras cargan los productos, y Login o lista según si el usuario ingresó (`Login.jsx`, `productos/index.jsx`) |
| Listas con `map` y `key` | Productos en `ProductList` y filas de la tabla en `Carrito` |
| Interfaz con React Bootstrap y CSS propio | `Card`, `Form`, `InputGroup`, `Spinner` y tabla de Bootstrap; estilos en `Login.css`, `Producto.css` y `Carrito.css` |

## Stack

- React 16 (componentes de clase)
- React Router 5
- React Bootstrap 1 (Bootstrap 4)
- Vite como herramienta de compilación (al principio era Create React App, ver más abajo)

## Estructura

```
index.html                  página base que carga src/index.jsx
src/
  index.jsx                 punto de entrada
  App.jsx                   rutas de la app
  Component/
    Login/                  formulario de ingreso
    Registro/               formulario de registro
    productos/
      index.jsx             ProductList: catálogo, buscador y carrito
      Producto.jsx          tarjeta de un producto
      Carrito/              tabla del carrito con subtotal, IVA y total
    Service/Services.js     llamadas a la API
  Util/Util.js              funciones del carrito y del filtro
public/                     favicon y manifest
```

## Cómo correrla hoy

Hace falta Node.js 20.19 o superior (o 22.12+) y npm.

```bash
npm install       # instala las dependencias
npm run dev       # servidor de desarrollo en http://localhost:3000 (también sirve npm start)
npm run build     # compila para producción en la carpeta build/
npm run preview   # sirve lo compilado en http://localhost:3000
```

### Limitaciones

- **La API ya no existe.** La app usa `http://tiendaonline2020.herokuapp.com/api`, que ya no está en línea. Las pantallas de Login y Registro se ven, pero ni el ingreso ni el registro funcionan. Si se entra directo a `/ProductList`, la lista se queda en el spinner porque no llegan productos.
- No hay sesión: al recargar la página hay que volver a ingresar.
- No está publicada en la web ni tiene pruebas automáticas.

## Código original (sin IA)

La rama [`codigo-sin-ia-legacy`](https://github.com/Gurizzo/Tienda/tree/codigo-sin-ia-legacy) tiene el código **tal como lo hicimos, sin IA**. Apunta al commit `f601ab4`: lo escrito en 2020 más las actualizaciones automáticas de dependencias que Dependabot propuso en 2020 y 2021. Para ver cómo programaba en ese momento, conviene mirar esa rama. Su build está en el Release `sin-ia`.

En la rama por defecto (`master`), los cambios **desde el 10/12/2026 se hicieron con IA** (Claude Code):

- Se pasó de Create React App, que está abandonado, a Vite. Se dejó un solo lockfile y se cerraron las alertas de seguridad de Dependabot ([PR #31](https://github.com/Gurizzo/Tienda/pull/31)).
- Se quitaron dependencias que no se usaban (axios, react-axios, prop-types y las de Testing Library), y los archivos con JSX pasaron a terminar en `.jsx`.
- Se reescribió este README y se agregaron las demos de las dos versiones. La lógica, las pantallas y el diseño de la app son los originales.
