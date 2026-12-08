# Simpático Records — notas técnicas

Para qué es la web, cómo se publica y cómo entra una cinta nueva: `../SPEC.md` (fuera del repositorio).

## Stack
- **Framework:** Next.js 14 (App Router), desplegado en Vercel. Producción = rama `main`.
- **Estilos:** CSS propio en `src/app/globals.css` (sin clases Tailwind en las páginas; Tailwind sigue instalado).
- **Tipografía:** solo Archivo (Google Fonts, ejes `wdth` y `wght`).
- **Datos:** en el código (`src/lib/archive.ts`, `src/lib/tapes.ts`), no en Sanity. Sanity (`zjswviqf` / `production`) sigue en `/studio`, sin uso.
- **Correo:** Resend (`/api/contact`, `/api/subscribe`).
- **Repo:** https://github.com/Mjvalmar70/Simpaticorecords_web

---

## Diseño (rediseño nov 2026)

Idea: la estantería del sello. Cada año es un lomo (grosor = nº de canciones); al sacarlo, la funda con sus notas.

- Fondo blanco puro, tinta `#121212`, un solo acento rojo `#e5361b` que solo se enciende con lo que suena. Modo oscuro automático.
- Archivo condensada en lomos, expandida y 800 en años y títulos.
- Portadas de los años: `Cover.tsx`, sistema activo en `COVER_SYSTEM` (`src/lib/site.ts`): `groove` (por defecto), `spectrum` o `found`.
- Descartado (dic 2026): la home como caja de discos (rama `the-crate`, no se publica).

---

## Rutas

```
/                          → Home: título, disco al frente, estantería (cintas y CDs + años), índice de moods y styles
/collections               → El archivo: todas las portadas
/collections/archive-YYYY  → Página de un año: portada, notas (tracklist), reproducir
/moods, /moods/[slug]      → Moods
/styles, /styles/[slug]    → Styles
/tapes                     → The Tapes (cintas y CDs; series juntas) + formulario (→ /api/contact)
/tapes/[slug]              → Una cinta o un CD: caja que se abre, listado por caras, reproducir
/about                     → About
/studio                    → Sanity Studio
/archive → /collections; /drops y /merch → / (segunda fase)
```

---

## Datos

### `src/lib/archive.ts`
`YEARS` (playlist, nº de canciones, duraciones, tracklist), `MOODS`, `STYLES`. Para añadir 2026: una entrada más en `YEARS` (sacada de Spotify).

### `src/lib/tapes.ts`
`TAPES`: una entrada por cinta o CD, en el orden en que llegaron.

| Campo | Notas |
|---|---|
| `slug` | URL `/tapes/<slug>` y nombre de la portada `public/images/tapes/<slug>.jpg` |
| `cat` | `T01…` cintas, `C01…` CDs |
| `title`, `year`, `circa` | `year: null` si no se puede fechar; `circa` si es aproximado |
| `dated` | una línea: cómo se fechó |
| `note` | opcional: para quién era, de qué serie es… |
| `cover`, `spine` | portada y colores del lomo (`bg`, `ink`) |
| `sides` | `{ A: [...], B?: [...] }` con el helper `t(artista, ...títulos)` |
| `playlistId` | id de la lista de Spotify ("The Tapes · <título>"); sin él la página dice "On Spotify soon" |
| `format` | `"cd"` (por defecto, cinta) |
| `disc`, `series`, `offSpotify`, `incomplete` | opcionales |

`TAPES_SORTED`: sin fecha a la izquierda, luego por año; una serie se agrupa en el año de su primera parte. `MISSING`: partes de una serie que se sabe que existen pero no han aparecido (hueco en la fila).

---

## Componentes clave
- `HomeShelf.tsx` — home: título, disco al frente (`SpinningCover` para un año, `Carrier` para una cinta o un CD) y la estantería de lomos.
- `Carrier.tsx` → `TapeCase.tsx` (caja de casete que se abre) o `CdCase.tsx` (caja de CD).
- `TapeSleeve.tsx`, `YearSleeve.tsx` — notas interiores.
- `PlaylistPage.tsx` — fichas de moods y styles.
- `player/PlayerProvider.tsx` + `player/PlayButton.tsx` — reproductor persistente (Spotify iFrame API). `PlayButton` recibe `item={{ playlistId, title, meta, year? }}`.
- `TapeForm.tsx` — formulario de The Tapes (con foto).

---

## API Routes

### `/api/contact` — POST
Notificación interna con los datos del formulario de The Tapes (y la foto, si la hay).
```json
{ "name": "...", "email": "...", "what": "...", "memory": "...", "photo": { "name": "...", "data": "<base64>" } }
```

### `/api/subscribe` — POST (segunda fase)
```json
{ "email": "...", "tag": "drops | merch-waitlist" }
```

**Sender:** `Simpático Records <hello@simpaticorecords.com>` (dominio verificado en Resend; DNS en Cloudflare)
**Recipient:** `mjvalmar70@gmail.com`

---

## Playlists de Spotify (moods y styles)

### Moods (7)
| Slug | Título | Spotify URL |
|------|--------|-------------|
| electronic-winter | Electronic Winter Mood | https://open.spotify.com/playlist/049Jod6fjgM4N4Gv3tbLCo |
| electronic-autumn | Electronic Autumn Mood | https://open.spotify.com/playlist/4MNVLphofZqfDA0RfMRTT9 |
| electronic-spring | Electronic Spring Mood | https://open.spotify.com/playlist/7jLSrdFFiBImHjbb5mvZjN |
| electronic-uptempo-winter | Electronic Uptempo Winter Mood | https://open.spotify.com/playlist/02T9JxWBG4eVXwiIgVEwGi |
| lazy-electronic-summer | Lazy Electronic Summer Mood | https://open.spotify.com/playlist/1AFwFfcgnYEqIkEs2DlYsX |
| running | Running | https://open.spotify.com/playlist/26h2BSQWp0G3PBXN1KEWZC |
| runningmal | Runningmal | https://open.spotify.com/playlist/60nhzjcgzs02LA5dD4Moav |

### Styles (18)
| Slug | Título | Spotify URL |
|------|--------|-------------|
| acid-jazz | Acid Jazz | https://open.spotify.com/playlist/1L0DtnYAMtf5xSVLhOZxXK |
| beautiful-songs | Beautiful Songs | https://open.spotify.com/playlist/0Si3npQeqyBK2BRcFlYQmr |
| blues | Blues | https://open.spotify.com/playlist/6C4KiurHW67bipsYe2gIKj |
| classic-indie-folk | Classic Indie Folk | https://open.spotify.com/playlist/7uEp0AaGmRDxGKiX0tNHG1 |
| classics | Classics | https://open.spotify.com/playlist/2idfxwCcyfjmLszvmRXGB9 |
| cool | Cool | https://open.spotify.com/playlist/3LVXDnF0vFWvxBzUqDWqGa |
| covers-and-rarities | Covers and Rarities | https://open.spotify.com/playlist/5MmlyUOKEPcFj9t0yXRVxU |
| en-espanol | En Español | https://open.spotify.com/playlist/6QGYKNGENvonXzMwE2SsZi |
| funky | Funky | https://open.spotify.com/playlist/6dGSmYhouNTwFiHk01YxBQ |
| happy-indie-songs | Happy Indie Songs | https://open.spotify.com/playlist/1gpVlyONJLGOL4AfzYKtbM |
| hip-hop | Hip Hop | https://open.spotify.com/playlist/1dSKAbwOVS1t5ug4OU661p |
| house | House | https://open.spotify.com/playlist/1ta3eSjjBTf6P921o5s6c0 |
| jazz | Jazz | https://open.spotify.com/playlist/3I02AQyELrEYgg87r2j1T7 |
| modern-classical-music | Modern Classical Music | https://open.spotify.com/playlist/34A7Y0k8R6HJRRWdTtOKuM |
| reggae | Reggae | https://open.spotify.com/playlist/1AN3Bp7JILiv5NNKxafBTa |
| soul | Soul | https://open.spotify.com/playlist/0upv1JWNX43xQOyb7crdU3 |
| uplifting-songs | Uplifting Songs | https://open.spotify.com/playlist/21sm6GjFXFfxa7lwWUbR36 |
| weird-songs | Weird Songs | https://open.spotify.com/playlist/7DVwVDgTzksQEpoBOVoyUV |

---

## Imágenes

```
/public/images/collections/   → {year}.png  (2005–2025)
/public/images/moods/         → {slug}.png
/public/images/styles/        → {slug}.png
/public/images/tapes/         → {slug}.jpg  (portadas rehechas de cintas y CDs)
```

---

## Comandos útiles

```bash
npm run dev            # desarrollo
npm run build          # comprobar antes de subir
rm -rf .next && npm run dev   # si hay errores de módulo
```

## Git
- Producción: `main`. Cada cambio en una rama nueva → vista previa en Vercel → `git push origin <rama>:main`.
- Ramas de trabajo: `the-tapes`, `the-cds` (ya en `main`), `energia` (serie "Empieza el año con energía"), `the-crate` (descartada).

## Vercel — Variables de entorno
```
NEXT_PUBLIC_SANITY_PROJECT_ID = zjswviqf
NEXT_PUBLIC_SANITY_DATASET    = production
NEXT_PUBLIC_SANITY_API_VERSION = 2024-01-01
RESEND_API_KEY                = (solo en Vercel — nunca en el repo)
RESEND_AUDIENCE_ID            = 323783cc-ac1a-4235-8849-3c96513ac738
```

*Actualizado el 8 dic 2026.*
