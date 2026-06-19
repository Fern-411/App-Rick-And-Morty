# Rick and Morty App

Plataforma web para explorar los personajes de la serie Rick and Morty, construida con React y consumiendo la [Rick and Morty API](https://rickandmortyapi.com/documentation).

## Funcionalidades

* **Exploración de Personajes:** Consumo eficiente de la [Rick and Morty API](https://rickandmortyapi.com/).
* **Búsqueda y Filtrado Avanzado:** * Filtrado combinado por nombre, estado vital y género.
  * **Debounce implementado:** Retraso inteligente en la entrada de texto para evitar saturar la API con peticiones innecesarias.
* **Paginación Dinámica:** Navegación mejorada con botones de salto rápido (Primera/Última) y un selector desplegable para ir directamente a cualquier página.
* **Sistema de Favoritos Robusto:**
  * Almacenamiento persistente local (`localStorage`).
  * **Sincronización Multi-Pestaña:** Los favoritos se actualizan en tiempo real en todas las pestañas abiertas del navegador.
  * Protección contra errores de parseo de JSON.
* **Vistas Detalladas:** Rutas dinámicas para ver la información completa de cada personaje.
* **Alto Rendimiento:** Uso estratégico de `React.memo`, `useMemo` y `useCallback` para prevenir renderizados innecesarios.
* **Accesibilidad (a11y):** HTML semántico y etiquetas `aria-live` para asegurar que la aplicación sea navegable por lectores de pantalla.

## Tecnologías

* **Frontend:** React 18
* **Enrutamiento:** React Router DOM v6
* **Build Tool:** Vite
* **Estilos:** CSS3 (Custom Properties, CSS Grid, Flexbox)
* **Estado:** React Context API + Custom Hooks

## Instalación y uso

Necesitas tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior).

```bash
# Clonar el repositorio
git clone https://github.com/usuario/rick-and-morty-app.git
cd rick-and-morty-app

# Instalar dependencias
npm install

# Levantar el servidor de desarrollo
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura del proyecto

```
src/
├── components/      # Componentes visuales reutilizables (UI)
├── context/         # Estado global de la aplicación (FavoritesProvider)
├── hooks/           # Lógica de negocio extraída (useCharacters, useDebounce)
├── pages/           # Vistas principales correspondientes a las rutas
├── services/        # Configuración de red y peticiones HTTP (fetch)
├── App.jsx          # Enrutador principal
└── main.jsx         # Punto de entrada de React
```

## API

Se utiliza el endpoint público de personajes:

- `GET /character` — listado con paginación y filtros
- `GET /character/:id` — detalle de un personaje

## Deploy

El proyecto está hosteado en Vercel.

## Autor
Desarrollado por Ronny.