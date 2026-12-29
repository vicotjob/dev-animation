# Reels de Galería Vértice

Videos verticales de obras de galeriavertice.mx, hechos con [Remotion](https://www.remotion.dev). Cada obra es un archivo en `obras/`; el diseño es el mismo para todas.

## Primera vez

1. [Descarga el ZIP](https://github.com/vicotjob/dev-animation/archive/refs/heads/main.zip), descomprímelo y cambia el nombre de la carpeta a `dev-animation`.
2. Node.js 20 o más reciente (`node -v` para comprobarlo).
3. En Windows, doble clic en `instalar.cmd`. En macOS (15 o más reciente), `npm install` en una terminal.

No copies `node_modules` entre Windows y Mac: sus componentes son distintos. Bórrala y vuelve a instalar.

El primer render descarga un navegador interno de Remotion, así que tarda más.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run nueva -- <dirección del producto>` | Baja foto y ficha; crea el borrador en `obras/` |
| `npm run cuadricula -- <slug>` | Foto con regla de 0 a 100, en `revision/` |
| `npm run revisar -- <slug>` | Hoja con un cuadro de cada escena, en `revision/` |
| `npm run render -- <slug>` | MP4 y portada, en `salida/` |
| `npm run dev` | Editor con vista previa (en Windows, también doble clic en `abrir-editor.cmd`) |

Si PowerShell dice que la ejecución de scripts está deshabilitada, usa `npm.cmd` en lugar de `npm`.

## Dónde está cada cosa

- `obras/*.json`: textos, tiempos y encuadres de cada reel
- `public/obras/<slug>/`: foto y audio de cada obra
- `src/marca.ts`: nombre, dirección, colores y tipografías de la galería
- `src/`: diseño y animación
- `salida/` y `revision/`: se crean en tu computadora y no se suben a GitHub
- `AGENTS.md`: reglas que ChatGPT lee antes de trabajar

## Licencia

Remotion es gratis para personas y para organizaciones de hasta 3 personas. Con 4 o más hace falta licencia de empresa: https://www.remotion.dev/license
