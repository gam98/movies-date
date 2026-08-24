# 🎬 Noche de Películas ❤️ | Invitación Romántica e Interactiva

Una aplicación web **mobile-first** desarrollada con **React, Vite, TypeScript y Tailwind CSS** diseñada para invitar a tu pareja a una cita inolvidable de películas.

La aplicación permite descubrir estrenos reales del **2026** (Comedia y Terror) consumiendo la API de **TMDb (The Movie Database)**, seleccionar una fecha y horario de septiembre de 2026 mediante un calendario visual, elegir el menú de comida y bebida con opciones personalizadas, y sellar la invitación con una entrada de cine interactiva, mensaje romántico editable y celebración con confeti.

---

## 🌟 Características

- **Estrenos reales 2026:** Integración directa con la API v3 de TMDb (`/discover/movie` y `/movie/{id}`).
- **Manejo inteligente de películas futuras:** Badges de "Próximamente" vs "Estrenada", sinopsis, duración por confirmar y fallback para años recientes.
- **Selector de fecha interactivo:** Calendario para septiembre de 2026 con días no disponibles y selector de horario (20:00, 21:00, 22:00, 23:00).
- **Menú para la cita:**
  - Selección múltiple de comidas (Pizza, Pochoclos, Sushi, Empanadas, etc.) y campo para otra opción personalizada con notas.
  - Selección de bebida con inputs condicionales (Gaseosa, Cerveza, Vino, Agua, Jugo, Otra).
- **Entrada de cine VIP:** Resumen visual estilo ticket de cine con borde troquelado y mensaje romántico editable.
- **Celebración:** Modal con animación de confeti (`canvas-confetti`), corazón palpitante y botón para copiar la invitación al portapapeles.
- **Diseño Mobile-First:** Experiencia fluida con estética dark cinema, glassmorphism y micro-animaciones.
- **Accesibilidad:** Soporte para navegación con teclado, atributos ARIA y alertas de error en vivo.

---

## 🚀 Requisitos previos

- **Node.js** v18 o superior.
- **npm**, **pnpm** o **yarn**.
- Una cuenta gratuita en [The Movie Database (TMDb)](https://www.themoviedb.org/).

---

## 🔑 Cómo obtener tu Token de TMDb

Para poder consultar las películas reales de 2026:

1. Ingresá en [themoviedb.org](https://www.themoviedb.org/) e iniciá sesión (o creá una cuenta gratuita si no la tenés).
2. Andá a la sección de **Configuración de tu cuenta**:
   - Hacé click en tu avatar > **Ajustes (Settings)** > **API** (o ingresá directamente a [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)).
3. Solicitá una clave de API si aún no la tenés (elegí la opción *Developer / Desarrollador*).
4. Copiá el **Token de acceso de lectura de la API (v3 auth / Bearer token)** (es un token largo que comienza con `eyJ...`).

---

## ⚙️ Configuración del archivo `.env`

1. En la raíz del proyecto, creá tu archivo `.env` basándote en `.env.example`:
   ```bash
   cp .env.example .env
   ```
2. Abrí el archivo `.env` y pegá tu token de TMDb:
   ```env
   VITE_TMDB_ACCESS_TOKEN=tu_token_largo_de_tmdb_aqui
   ```

> **Nota:** El archivo `.env` ya se encuentra incluido en el `.gitignore` para evitar que tus credenciales se suban a repositorios públicos.

---

## 📦 Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. Abrí en tu navegador la URL local indicada en la terminal (usualmente `http://localhost:5173`).

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

---

## ⚠️ Advertencia de Seguridad

> [!WARNING]
> Las variables de entorno que inician con `VITE_*` quedan **expuestas en el código frontend del cliente**.
> 
> En este proyecto cliente puro (SPA), el token de lectura de TMDb es accesible desde las herramientas de desarrollo del navegador. 
> 
> **Recomendación para despliegues públicos / producción:**
> Si planeás publicar la web en internet accesible a cualquier usuario, se recomienda implementar una pequeña **función serverless (Vercel / Netlify Functions, Cloudflare Workers)** o un **backend proxy** que guarde el token en el servidor y reenvíe las peticiones a TMDb, protegiendo así tus claves de acceso.

---

## 📂 Estructura del Proyecto

```text
movies-date/
├── src/
│   ├── components/
│   │   ├── ProgressSteps.tsx     # Wizard de 4 pasos interactivo
│   │   ├── MovieCard.tsx         # Tarjeta de película con póster y detalles
│   │   ├── MovieSelector.tsx     # Paso 1: Filtros de comedia/terror y listado
│   │   ├── MovieSkeleton.tsx     # Skeletons de carga con efecto shimmer
│   │   ├── DateSelector.tsx      # Paso 2: Calendario Septiembre 2026 y horarios
│   │   ├── FoodSelector.tsx      # Paso 3: Selector múltiple de comida
│   │   ├── DrinkSelector.tsx     # Paso 3: Selector con inputs condicionales
│   │   ├── PlanSummary.tsx       # Paso 4: Ticket de cine y mensaje editable
│   │   ├── SuccessModal.tsx      # Modal de confirmación y confeti
│   │   ├── ErrorState.tsx        # Estado de error amigable y reintento
│   │   └── EmptyMovieState.tsx   # Estado vacío con fallback de años recientes
│   ├── data/
│   │   └── unavailableDates.ts   # Días deshabilitados de septiembre 2026
│   ├── services/
│   │   └── tmdb.ts               # Cliente API de TMDb v3 con Bearer token
│   ├── types/
│   │   ├── tmdb.ts               # Interfaces TypeScript para TMDb
│   │   └── plan.ts               # Modelos de datos para el plan de la cita
│   ├── utils/
│   │   ├── date.ts               # Formateador de fechas y generador de grilla
│   │   └── validation.ts         # Validaciones paso a paso
│   ├── App.tsx                   # Estado principal y orquestador de pasos
│   ├── main.tsx                  # Punto de entrada React
│   └── index.css                 # Configuración Tailwind y estilos cinema
├── .env.example                  # Plantilla de variables de entorno
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

¡Que disfruten una hermosa noche de películas juntos! 🍿🥂❤️
