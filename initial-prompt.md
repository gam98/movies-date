Crea una aplicación web mobile-first con React + Vite para invitar a mi novia a una noche de películas.

## Objetivo

La aplicación debe ser una invitación romántica, moderna e interactiva. Debe permitir buscar y elegir películas reales de comedia o terror estrenadas en 2026, seleccionar una fecha de septiembre, decidir comida y bebida, y finalmente confirmar el plan.

La interfaz y todos los textos deben estar en español.

## Stack técnico

- React + Vite
- TypeScript
- Tailwind CSS si está disponible; si no, CSS Modules o CSS organizado
- Componentes funcionales y hooks
- `lucide-react` para íconos si está disponible
- API real: TMDb API v3
- No crear backend para esta primera versión
- Diseño responsive con enfoque mobile-first
- No usar películas mock como contenido principal

## Seguridad de credenciales

Usar una variable de entorno:

```env
VITE_TMDB_ACCESS_TOKEN=tu_token_de_tmdb
```

Crear también un archivo `.env.example`:

```env
VITE_TMDB_ACCESS_TOKEN=
```

Importante:
- No hardcodear tokens ni claves reales en el código.
- Agregar `.env` al `.gitignore`.
- Documentar en el README cómo crear una cuenta en TMDb, generar el token de lectura y cargarlo en `.env`.
- Aclarar en el README que las variables `VITE_*` quedan expuestas al cliente en un frontend puro; para producción, se recomienda usar un backend o serverless function/proxy que proteja el token.

## Integración con TMDb

Usar `fetch` nativo y la base URL:

```ts
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
```

Enviar el token mediante header:

```ts
headers: {
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
  'Content-Type': 'application/json',
}
```

Crear un archivo:

```text
src/services/tmdb.ts
```

Implementar estas funciones:

```ts
getMoviesByGenre(genreId: number, page?: number): Promise<TmdbMovie[]>
getMovieDetails(movieId: number): Promise<TmdbMovieDetails>
getImageUrl(path: string | null, size?: string): string | null
```

Usar el endpoint:

```text
GET /discover/movie
```

Parámetros requeridos:

```text
language=es-AR
sort_by=popularity.desc
include_adult=false
include_video=false
primary_release_year=2026
with_genres={genreId}
page={page}
```

IDs de género:

```ts
const GENRES = {
  COMEDY: 35,
  HORROR: 27,
} as const;
```

Para obtener detalles reales, incluyendo duración, usar:

```text
GET /movie/{movie_id}?language=es-AR
```

Usar imágenes de TMDb con:

```ts
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
```

Por ejemplo:

```ts
`${TMDB_IMAGE_BASE_URL}/w500${posterPath}`
```

Si no hay póster, mostrar un placeholder elegante con gradiente, ícono de película y el título.

## Manejo de películas futuras

Como el año 2026 puede contener películas aún no estrenadas, sin sinopsis en español, sin duración o sin póster:

- Mostrar el año desde `release_date`.
- Si no hay duración, mostrar “Duración por confirmar”.
- Si no hay sinopsis, mostrar “Sin sinopsis disponible todavía”.
- Si no hay fecha de estreno, no mostrarla como opción principal.
- Mostrar claramente un badge:
  - “Próximamente” si la fecha de estreno es posterior a la fecha actual.
  - “Estrenada” si ya fue estrenada.
- No inventar información de películas.
- Incluir un estado vacío si TMDb no devuelve películas de ese género en 2026.
- En estado vacío, ofrecer botones para:
  - Reintentar.
  - Ver películas del año más reciente disponible, dejando claro que ya no se aplica el filtro estricto de 2026.

## Diseño visual

Diseñar una interfaz cálida, romántica y cinematográfica:

- Fondo oscuro inspirado en una sala de cine.
- Degradados en negro, bordó, violeta profundo y rosa.
- Detalles luminosos sutiles en rojo o rosa.
- Tarjetas redondeadas y efecto glassmorphism ligero.
- Excelente experiencia móvil.
- Ancho máximo cómodo en escritorio.
- Animaciones breves al seleccionar película, cambiar de paso y confirmar.
- Usar íconos de película, calendario, comida, bebida, corazón, ticket y flechas.

No hacer una interfaz excesivamente recargada.

## Flujo de usuario

Crear una experiencia tipo wizard con cuatro pasos y un indicador de progreso:

1. Elegir película.
2. Elegir fecha.
3. Elegir comida y bebida.
4. Confirmar plan.

Debe ser posible volver al paso anterior sin perder ninguna selección.

## Paso 1: Elegir película

Encabezado:

```text
¿Te invito a una noche de peli conmigo? 🎬❤️
```

Subtítulo:

```text
Elegí una película para nuestra cita.
```

Agregar tabs o botones de filtro:

- Comedia
- Terror

Al cambiar de género:

- Llamar a TMDb para obtener películas reales de 2026.
- Mostrar un skeleton loader mientras se carga.
- Manejar errores de red o token inválido.
- Mostrar un botón “Reintentar” ante un error.
- Reiniciar la película elegida solo si la película seleccionada ya no pertenece al género activo.

Cada tarjeta de película debe incluir:

- Póster real desde TMDb, si existe.
- Título.
- Género activo.
- Año de estreno.
- Fecha de estreno.
- Duración, obtenida desde detalles al seleccionar o cargar la tarjeta.
- Puntaje de TMDb y cantidad de votos si están disponibles.
- Sinopsis breve, con un máximo de líneas visuales.
- Estado “Próximamente” o “Estrenada”.
- Un estado visual evidente cuando está seleccionada.
- Un botón accesible: “Elegir esta película”.

Usar paginación o un botón “Cargar más películas”.

Permitir seleccionar solo una película.

Al seleccionar una película, guardar al menos:

```ts
type SelectedMovie = {
  id: number;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  overview: string;
  releaseDate: string;
  runtime: number | null;
  voteAverage: number;
  voteCount: number;
  genre: 'Comedia' | 'Terror';
};
```

## Paso 2: Fecha de septiembre

Título:

```text
¿Qué día de septiembre te queda mejor? 📅
```

Crear un selector visual para septiembre de 2026.

Requisitos:

- Mostrar todos los días del mes de septiembre de 2026.
- Mostrar nombre abreviado de los días de la semana.
- Crear una grilla responsive de calendario.
- Definir algunos días no disponibles localmente para hacer la experiencia más realista.
- Permitir elegir una sola fecha disponible.
- No permitir elegir días no disponibles.
- Mostrar la fecha seleccionada con formato localizado:
  - “Sábado 19 de septiembre de 2026”.
- Mostrar una sugerencia:
  - “Plan sugerido: 21:00 h”.
- Incluir selector de horario:
  - 20:00
  - 21:00
  - 22:00
  - 23:00

Usar APIs nativas como `Intl.DateTimeFormat('es-AR', ...)` para formatear fechas.

## Paso 3: Comida y bebida

Título:

```text
Ahora falta lo más importante: ¿qué comemos? 🍿
```

### Comida

Permitir seleccionar una o varias opciones:

- Pizza
- Hamburguesas
- Empanadas
- Pochoclos
- Papas fritas
- Sushi
- Helado
- Otra opción

Cuando se seleccione “Otra opción”, mostrar un input:

```text
Ej.: tacos, milanesas, picada…
```

Agregar un input opcional de aclaraciones:

Label:

```text
¿Alguna aclaración para la comida?
```

Placeholder:

```text
Ej.: sin cebolla, con extra queso…
```

### Bebida

Permitir elegir una única bebida principal:

- Gaseosa
- Cerveza
- Vino
- Agua
- Jugo
- Otra

Lógica condicional:

- Si elige “Gaseosa”, mostrar input obligatorio:
  - Label: “¿Qué gaseosa?”
  - Placeholder: “Ej.: Coca-Cola, Sprite, Pepsi…”
- Si elige “Cerveza”, mostrar input opcional:
  - Label: “¿Cuál cerveza?”
  - Placeholder: “Ej.: Patagonia, Heineken, Quilmes…”
- Si elige “Vino”, mostrar input opcional:
  - Label: “¿Qué vino?”
  - Placeholder: “Ej.: Malbec, tinto dulce…”
- Si elige “Otra”, mostrar input obligatorio:
  - Label: “Especificá la bebida”
  - Placeholder: “Ej.: limonada, fernet, té frío…”

No permitir continuar si la bebida seleccionada exige un detalle y dicho detalle está vacío.

## Paso 4: Confirmación

Mostrar una tarjeta final visualmente similar a una entrada de cine o invitación romántica.

Título:

```text
¡Nuestro plan está listo! ❤️
```

Incluir:

- Póster pequeño de la película.
- Título de película.
- Género.
- Estado de estreno.
- Fecha elegida.
- Horario.
- Comidas seleccionadas.
- Otras comidas, si fueron especificadas.
- Aclaraciones de comida.
- Bebida seleccionada.
- Detalle de la bebida.
- Mensaje romántico editable.

Agregar textarea:

Label:

```text
Mensaje para vos
```

Valor inicial:

```text
Me encantaría compartir esta noche de películas con vos ❤️
```

Botones:

- “Confirmar nuestra cita”.
- “Editar plan”.

Al confirmar:

- Mostrar un modal o pantalla de éxito.
- Incluir corazón, confeti sutil mediante CSS o ticket animado.
- Mostrar:

```text
¡Cita confirmada! Preparate para una noche linda juntos 🍿🎬❤️
```

No es necesario guardar ni enviar datos a un backend.

## Validaciones

- No permitir avanzar sin seleccionar una película.
- No permitir avanzar sin seleccionar una fecha.
- No permitir avanzar sin elegir al menos una comida.
- No permitir avanzar sin seleccionar una bebida.
- Exigir el detalle cuando se seleccione gaseosa u otra bebida.
- Mostrar errores cortos, claros y accesibles.
- Mantener los datos elegidos al navegar entre pasos.

## Accesibilidad

- Usar elementos `button`, `input`, `label`, `fieldset` y `legend` apropiadamente.
- Las tarjetas de películas deben poder seleccionarse mediante teclado.
- Agregar `aria-label` cuando sea necesario.
- No depender exclusivamente del color para mostrar selección o error.
- Asegurar contraste suficiente.
- Mostrar `aria-live="polite"` para errores y cambios de estado de carga.

## Estructura esperada

```text
src/
  components/
    ProgressSteps.tsx
    MovieCard.tsx
    MovieSelector.tsx
    MovieSkeleton.tsx
    DateSelector.tsx
    FoodSelector.tsx
    DrinkSelector.tsx
    PlanSummary.tsx
    SuccessModal.tsx
    ErrorState.tsx
    EmptyMovieState.tsx
  data/
    unavailableDates.ts
  services/
    tmdb.ts
  types/
    tmdb.ts
    plan.ts
  utils/
    date.ts
    validation.ts
  App.tsx
  main.tsx
  index.css
.env.example
README.md
```

## Tipos sugeridos

```ts
type DatePlan = {
  date: string;
  time: string;
};

type FoodSelection = {
  selected: string[];
  otherFood: string;
  notes: string;
};

type DrinkSelection = {
  type: string;
  detail: string;
};

type DateNightPlan = {
  movie: SelectedMovie | null;
  datePlan: DatePlan;
  food: FoodSelection;
  drink: DrinkSelection;
  romanticMessage: string;
};
```

## Entregable

Generar todos los archivos completos y funcionales para ejecutar con:

```bash
npm install
npm run dev
```

Incluir un README con:

1. Instalación.
2. Cómo obtener el token de TMDb.
3. Cómo crear el archivo `.env`.
4. Cómo ejecutar el proyecto.
5. Advertencia de seguridad sobre exponer `VITE_TMDB_ACCESS_TOKEN` en una aplicación puramente frontend.
6. Sugerencia de implementar un proxy/backend antes de desplegar la aplicación públicamente.

Priorizar código limpio, tipado fuerte, componentes reutilizables y una experiencia móvil excelente.