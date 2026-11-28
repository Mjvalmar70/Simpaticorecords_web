# Simpático Records — Project Specs

## Stack
- **Framework:** Next.js 14 (App Router)
- **CMS:** Sanity v3 (project ID: `zjswviqf`, dataset: `production`)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Fonts:** Playfair Display (títulos) + DM Sans (cuerpo, labels, botones)
- **Email:** Resend (transactional + audience)
- **Repo:** https://github.com/Mjvalmar70/Simpaticorecords_web
- **Deploy:** Vercel ✓ (live)

---

## Design System (rediseño nov 2026)

Idea: la estantería del sello. Cada año es un lomo (grosor = nº de canciones); al sacarlo, la funda con sus notas.

- Fondo blanco puro, tinta `#121212`, un solo acento rojo `#e5361b` que solo se enciende con lo que suena. Modo oscuro automático.
- Tipografía: solo Archivo (Google Fonts, ejes wdth y wght): condensada en lomos, expandida y 800 en años y títulos.
- Estilos en `src/app/globals.css` (CSS propio, sin clases Tailwind en las páginas).
- Portadas: `src/components/Cover.tsx`. Sistema activo en `COVER_SYSTEM` (`src/lib/site.ts`): `groove` (por defecto), `spectrum` o `found`.
- Reproductor persistente: `src/components/player/PlayerProvider.tsx` (Spotify iFrame API).

---

## Arquitectura de rutas

```
/                          → Home: estantería de lomos + índice de moods y styles
/collections               → El archivo: todas las portadas
/collections/archive-YYYY  → Página de un año: portada, notas (tracklist), reproducir
/moods, /moods/[slug]      → Moods
/styles, /styles/[slug]    → Styles
/tapes                     → The Tapes + formulario (→ /api/contact)
/about                     → About
/studio                    → Sanity Studio
/archive → /collections; /drops y /merch → / (segunda fase)
```

**Datos:** las páginas públicas leen de `src/lib/archive.ts` (playlists, duraciones y tracklists sacados de Spotify), no de Sanity. Para añadir 2026: una entrada más en `YEARS`.

---

## API Routes

### `/api/subscribe` — POST
Añade email a audiencia Resend + envía notificación interna.
```json
{ "email": "...", "tag": "drops | merch-waitlist" }
```

### `/api/contact` — POST
Envía email de notificación interna con datos del formulario de tapes.
```json
{ "name": "...", "email": "...", "what": "...", "memory": "..." }
```

**Sender:** `Simpático Records <hello@simpaticorecords.com>` (dominio verificado en Resend; DNS en Cloudflare)
**Recipient:** `mjvalmar70@gmail.com`

---

## Sanity — Schemas

### collection
| Campo | Tipo | Notas |
|-------|------|-------|
| title | string | "The best of 2025 by simpaticorecords" |
| slug | slug | "archive-2025" |
| year | number | |
| shortDescription | text | |
| spotifyUrl | url | URL directa de Spotify |
| embedCode | text | Embed URL (generada desde spotifyUrl con toEmbedUrl()) |
| featured | boolean | Solo 2020 = true |

### mood
| Campo | Tipo | Notas |
|-------|------|-------|
| title | string | |
| slug | slug | |
| shortDescription | text | |
| spotifyUrl | url | ✓ |
| embedCode | text | |

### style
| Campo | Tipo | Notas |
|-------|------|-------|
| title | string | |
| slug | slug | |
| shortDescription | text | |
| spotifyUrl | url | ✓ |
| embedCode | text | |

---

## Contenido en Sanity

### Collections (21) ✓ Completo
2025, 2024, 2023, 2022, 2021, 2020 (featured), 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005

### Moods (7) ✓ Completo
| Slug | Título | Spotify URL |
|------|--------|-------------|
| electronic-winter | Electronic Winter Mood | https://open.spotify.com/playlist/049Jod6fjgM4N4Gv3tbLCo |
| electronic-autumn | Electronic Autumn Mood | https://open.spotify.com/playlist/4MNVLphofZqfDA0RfMRTT9 |
| electronic-spring | Electronic Spring Mood | https://open.spotify.com/playlist/7jLSrdFFiBImHjbb5mvZjN |
| electronic-uptempo-winter | Electronic Uptempo Winter Mood | https://open.spotify.com/playlist/02T9JxWBG4eVXwiIgVEwGi |
| lazy-electronic-summer | Lazy Electronic Summer Mood | https://open.spotify.com/playlist/1AFwFfcgnYEqIkEs2DlYsX |
| running | Running | https://open.spotify.com/playlist/26h2BSQWp0G3PBXN1KEWZC |
| runningmal | Runningmal | https://open.spotify.com/playlist/60nhzjcgzs02LA5dD4Moav |

### Styles (18) ✓ Completo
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

Todas las imágenes son locales en `/public/images/`:

```
/public/images/collections/   → {year}.png  (2005–2025, todos los años)
/public/images/moods/         → {slug}.png  (7 moods)
/public/images/styles/        → {slug}.png  (18 estilos)
```

Las imágenes se asignan en código por slug/año — no se suben a Sanity.

---

## Componentes clave

### `HeroCursorTrail`
- Hero fullscreen con efecto trail al mover el cursor
- Imágenes del trail: mezcla de collections + moods + styles (25 imágenes en rotación)
- Throttle: 320ms, max 4 imágenes en pantalla, fade 1600ms
- Título y botones se desvanecen al hacer scroll (`useScroll` + `useTransform`)
- Mobile: grid estático de 3 imágenes

### `CollectionCard`
- Muestra imagen de portada + año + hover con "Listen on Spotify"
- El título visible es solo el año (`displayTitle = String(collection.year)`)

### `MoodCard`
- Misma estructura que CollectionCard
- Imagen desde `/public/images/moods/{slug}.png`

### `SpotifyEmbed`
- Recibe `embedUrl` generada con `toEmbedUrl()` desde `src/lib/data.ts`
- Convierte `open.spotify.com/playlist/` → `open.spotify.com/embed/playlist/`
- Soporta también URLs de álbum (`/album/`)
- Muestra iframe + botón "Open on Spotify ↗"

---

## Utilidades — `src/lib/data.ts`

- `toEmbedUrl(url)` — convierte URL de Spotify a embed URL
- `gradientBySlug` — mapa de gradientes oscuros por slug de colección (2005–2025)
- Interfaces: `Collection`, `Mood`, `Style`
- Constantes: `SPOTIFY_PLACEHOLDER`, `SPOTIFY_EMBED_PLACEHOLDER`, `MANIFESTO`

---

## Pendiente

- [x] Dominio `simpaticorecords.com` verificado en Resend; sender `hello@simpaticorecords.com`
- [ ] Añadir Spotify URLs a las colecciones en Sanity (actualmente usan placeholder)
- [ ] Contenido real para /tapes (cassettes y CDs históricos)
- [ ] Contenido real para /merch (cuando haya producto)

---

## Comandos útiles

```bash
# Dev
npm run dev

# Build
npm run build

# Limpiar caché y reiniciar (cuando hay errores de módulo)
rm -rf .next && npm run dev

# Deploy manual a Vercel
vercel --prod
```

## Git
- Repo: https://github.com/Mjvalmar70/Simpaticorecords_web
- Branch principal: `main`
- Checkpoint pre-refactor UX: `ed0d414`

## Vercel — Variables de entorno
```
NEXT_PUBLIC_SANITY_PROJECT_ID = zjswviqf
NEXT_PUBLIC_SANITY_DATASET    = production
NEXT_PUBLIC_SANITY_API_VERSION = 2024-01-01
RESEND_API_KEY                = (solo en Vercel — nunca en el repo)
RESEND_AUDIENCE_ID            = 323783cc-ac1a-4235-8849-3c96513ac738
```
