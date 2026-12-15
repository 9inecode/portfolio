# Portfolio — Next.js

Portfolio personal creativo y colorido: videojuegos, sistemas para negocios y páginas web.
Hecho con Next.js (App Router) + CSS puro, sin dependencias extra. Listo para desplegar en Vercel.

## Editar el contenido

Todo el texto, proyectos, enlaces y datos de contacto viven en **`lib/content.ts`**:

- `profile` → nombre, iniciales del logo, roles que rotan en el hero, bio, email, redes, stack y estadísticas.
- `services` → las tarjetas de servicios.
- `marquee` → frases de las cintas animadas.
- `projects` → proyectos (título, categoría, año, descripción, tags, enlace `href`, portada `cover`/`image` y colores `accent`).
- `trailer` → textos y rutas del tráiler destacado (sección "Tráiler").
- `processSteps` → pasos del proceso de trabajo.

## Registro a la beta

- Sección **"04 — Beta"** (`components/BetaSignup.tsx`, `#beta`) + endpoint `POST /api/beta` (`app/api/beta/route.ts`).
- El formulario pide solo el correo, valida en cliente y servidor, incluye honeypot antispam y límite de intentos por IP. Al registrarse muestra **"¡Estás en la lista!"** con el mensaje de que la beta le llegará cuando esté disponible, y recuerda el registro en `localStorage` para no volver a pedirlo.
- Textos editables en `lib/content.ts` → objeto `beta`.

### Dónde se guardan los registros

| Entorno | Comportamiento |
|---|---|
| Local (`npm run dev`) sin configuración | Se añaden a `.data/beta-signups.jsonl` (ignorado por git) |
| Vercel / producción | Usa `BETA_WEB3FORMS_KEY` o `BETA_WEBHOOK_URL` (ver abajo) |

Define **una** de estas variables en Vercel → Project → Settings → Environment Variables (y haz redeploy), o en `.env.local` para probar en local. Ver `.env.example`.

**Opción A — Web3Forms (recomendada, 1 minuto):**
1. Entra en https://web3forms.com y escribe `fidelgnzf@gmail.com`.
2. Copia la *access key* que te llega por correo.
3. Define `BETA_WEB3FORMS_KEY=<tu clave>`. Cada registro llega como correo a tu bandeja (puedes responder directamente al interesado).

**Opción B — Webhook (Google Sheets, Formspree, Make, Zapier…):**
Define `BETA_WEBHOOK_URL=<url>`. El endpoint hace `POST` con este JSON:

```json
{ "email": "persona@correo.com", "source": "portfolio-beta", "game": "Yvy Maraey — La Tierra Sin Mal", "submittedAt": "2026-12-15T20:00:00.000Z" }
```

Ejemplo para Google Sheets (Extensiones → Apps Script → Implementar como aplicación web, acceso "cualquier persona"):

```js
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Beta") || ss.insertSheet("Beta");
  if (sheet.getLastRow() === 0) sheet.appendRow(["Fecha", "Email"]);
  sheet.appendRow([new Date(), data.email]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Tráiler del juego

- `public/media/yvy-maraey-trailer.mp4` → últimos 20 s del tráiler (1280×720, H.264 + AAC, faststart, 8,5 MB).
- `public/media/yvy-maraey-poster.jpg` → póster (fotograma de la fogata); se usa en la sección Tráiler y como portada de la tarjeta de Yvy Maraey.

Para regenerarlo desde el AVI original (últimos 20 segundos):

```bash
ffmpeg -ss 10 -i "D:/yvy-maraey-2d/trailer_yvy_maraey_30s.avi" -t 20 \
  -vf "scale=1280:720:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf 23 -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 160k -ar 48000 -af "loudnorm=I=-16:TP=-1.5:LRA=11" \
  -movflags +faststart public/media/yvy-maraey-trailer.mp4
```

Los colores globales están en las variables CSS al inicio de `app/globals.css`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Desplegar en Vercel

Opción A — desde la web:

1. Sube el proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. En [vercel.com/new](https://vercel.com/new) importa el repo.
3. Vercel detecta Next.js automáticamente: pulsa **Deploy** (sin configuración extra).

Opción B — desde la terminal:

```bash
npx vercel        # preview
npx vercel --prod # producción
```
