# 🎬 Noche de Películas ❤️ | Invitación Romántica e Interactiva

Una aplicación web **mobile-first** desarrollada con **React, Vite, TypeScript y Tailwind CSS** diseñada para invitar a tu pareja a una cita inolvidable de películas.

La aplicación permite descubrir estrenos reales del **2026** (Comedia y Terror) consumiendo la API de **TMDb (The Movie Database)**, seleccionar una fecha de septiembre de 2026 mediante un calendario visual, elegir el menú de comida y bebida con opciones personalizadas, y sellar la invitación con una entrada de cine interactiva, mensaje romántico editable, envío automático a **Discord vía AWS Lambda**, exportación en **imagen PNG de alta calidad** y compartir directo por **WhatsApp**.

---

## 🌟 Características

- **Estrenos reales 2026:** Integración directa con la API v3 de TMDb (`/discover/movie` y `/movie/{id}`).
- **Maratón o película única:** Selección de una o múltiples películas para la función.
- **Selector de fecha interactivo:** Calendario para septiembre de 2026 con días disponibles y bloqueados.
- **Menú para la cita:**
  - Selección múltiple de comidas (Pizza, Pochoclos, Sushi, Empanadas, etc.) y campo para otra opción personalizada con notas.
  - Selección de bebida con inputs condicionales (Gaseosa, Cerveza, Vino, Agua, Jugo, Otra).
- **Entrada de cine VIP:** Resumen visual estilo ticket de cine con borde troquelado y mensaje romántico editable.
- **Notificación a Discord vía AWS Lambda:** Al confirmar la cita, los datos se envían a una función AWS Lambda que publica un Embed estilizado con pósters, menú y detalles en un canal de Discord.
- **Exportación a Imagen (PNG):** Descarga directa de la entrada de cine como imagen de alta resolución (`html-to-image`) lista para guardar o enviar.
- **Compartir por WhatsApp:** Generación de mensaje formateado con emojis o activación de la Web Share API nativa.
- **Celebración:** Modal con animación de confeti (`canvas-confetti`), corazón palpitante y botón para copiar la invitación.

---

## 🚀 Requisitos previos

- **Node.js** v18 o superior.
- **npm**, **pnpm** o **yarn**.
- Una cuenta gratuita en [The Movie Database (TMDb)](https://www.themoviedb.org/).
- *(Opcional)* AWS Lambda + API Gateway y un Webhook de Discord.

---

## 🔑 Variables de Entorno

Creá tu archivo `.env` basándote en `.env.example`:

```bash
cp .env.example .env
```

Configurá las variables:

```env
# Token de acceso de lectura v3 de TMDb (https://www.themoviedb.org/settings/api)
VITE_TMDB_ACCESS_TOKEN=tu_token_de_tmdb

# Endpoint POST de tu AWS Lambda en API Gateway (Opcional)
VITE_LAMBDA_API_URL=https://tu-api-id.execute-api.us-east-1.amazonaws.com/prod/invitation
```

---

## ⚡ Función AWS Lambda (Discord Webhook)

El código fuente de la función Lambda se encuentra en [`lambda/index.mjs`](file:///home/gabriel/sides-projects/movies-date/lambda/index.mjs).

### Despliegue en AWS:
1. Creá una función Lambda en AWS con runtime **Node.js 18.x** o **20.x**.
2. Copiá el contenido de `lambda/index.mjs` en el editor de código de la Lambda.
3. En la pestaña **Configuration > Environment variables**, agregá:
   - `DISCORD_WEBHOOK_URL`: La URL del webhook creado en tu servidor de Discord.
   - `ALLOWED_ORIGIN`: El dominio de tu frontend (ej: `https://tu-app.netlify.app` o `*`).
4. Creá un trigger de **API Gateway (HTTP API o REST API)**:
   - Método: `POST` (con soporte CORS habilitado).
5. Copiá la URL del endpoint generado y pegala en `VITE_LAMBDA_API_URL` en tu archivo `.env`.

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

3. **Compilar para producción:**
   ```bash
   npm run build
   ```

4. **Ejecutar linter:**
   ```bash
   npm run lint
   ```

---

## 📂 Estructura del Proyecto

```text
movies-date/
├── lambda/
│   ├── index.mjs             # Handler Node.js para AWS Lambda -> Discord Webhook
│   └── example.js            # Archivo de ejemplo para referencia
├── src/
│   ├── components/
│   │   ├── ProgressSteps.tsx     # Wizard de 4 pasos interactivo
│   │   ├── MovieCard.tsx         # Tarjeta de película con póster y detalles
│   │   ├── MovieSelector.tsx     # Paso 1: Filtros de comedia/terror y listado
│   │   ├── DateSelector.tsx      # Paso 2: Calendario Septiembre 2026
│   │   ├── FoodSelector.tsx      # Paso 3: Selector de comidas con notas
│   │   ├── DrinkSelector.tsx     # Paso 3: Selector de bebidas con inputs dinámicos
│   │   ├── PlanSummary.tsx       # Paso 4: Ticket VIP de cine editable
│   │   └── SuccessModal.tsx      # Modal de confirmación, descarga PNG y WhatsApp
│   ├── services/
│   │   ├── tmdb.ts               # Consumo de la API de TMDb v3
│   │   └── invitationService.ts  # Envío de plan a AWS Lambda
│   ├── utils/
│   │   ├── share.ts              # Exportación PNG (html-to-image) y WhatsApp share
│   │   ├── date.ts               # Formateo y utilidades de fechas
│   │   └── validation.ts         # Validaciones paso a paso
│   ├── types/
│   │   ├── tmdb.ts               # Tipos de TMDb
│   │   └── plan.ts               # Tipos del plan e interfaces de Lambda
│   ├── App.tsx                   # Componente principal y orquestador del wizard
│   └── main.tsx                  # Punto de entrada
└── package.json
```
