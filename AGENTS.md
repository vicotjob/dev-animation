# Instrucciones para el asistente (ChatGPT, Codex u otro)

Este proyecto produce reels verticales (1080 × 1920, 30 fps) de obras de galeriavertice.mx con Remotion.
Quien te escribe maneja redes sociales y no programa. Responde en español de México, sin jerga, y ejecuta tú los comandos.

## Regla principal

Para hacer o cambiar un reel se edita **solo** `obras/<slug>.json`. No toques `src/`, `scripts/`, `package.json` ni `remotion.config.ts` salvo que te pidan de forma explícita cambiar el diseño de todos los videos.

El `<slug>` es el final de la dirección del producto: `galeriavertice.mx/products/cielo` tiene el slug `cielo`.

## Flujo para un reel nuevo

1. `npm run nueva -- <dirección del producto>` baja la foto y crea el borrador `obras/<slug>.json`.
2. Compara artista, título, técnica, medidas y edición con la página. Si algo no coincide o parece mal escrito, pregunta; no lo corrijas por tu cuenta.
3. `npm run cuadricula -- <slug>` crea `revision/<slug>-cuadricula.png`, la foto con una regla de 0 a 100. **Abre la imagen y mírala** antes de escribir coordenadas.
4. Propón a la persona de 3 a 5 detalles con su texto y **espera su visto bueno**.
5. Escribe las escenas en el JSON.
6. `npm run revisar -- <slug>` crea `revision/<slug>-hoja.png` con un cuadro de cada escena. **Ábrela** y comprueba que cada trazo rodea el detalle correcto sin cortarlo, que el detalle se ve completo y que el texto coincide con lo que se ve. Corrige y repite hasta que quede bien.
7. Muestra la hoja y pide aprobación.
8. Con la aprobación, `npm run render -- <slug>` crea `salida/<slug>.mp4` y `salida/<slug>-portada.png`.

Si un comando marca `ERROR`, el mensaje dice qué campo corregir.

## Formato de `obras/<slug>.json`

Guíate por `obras/flor-y-mariposa.json`, que está completo y aprobado como ejemplo.

| Campo | Qué es | Límites |
|---|---|---|
| `escenas` | Acercamientos, en orden | 2 a 6 |
| `texto` | Frase en pantalla. `*así*` sale en color dorado | 60 caracteres; ideal, menos de 35 |
| `segundos` | Duración de la escena | 1.8 a 8; lo normal es 2.4 a 3.2 |
| `foco` | `x`, `y`: punto al que mira la cámara | 0 a 100, según la cuadrícula |
| `ancho` | Porcentaje del ancho de la foto que se ve. Menor = más cerca | 12 a 100; lo normal es 18 a 45 |
| `marca` | Opcional. Trazo rojo: centro `x`, `y` y radios `rx`, `ry` | `rx` es % del ancho y `ry` % del alto |
| `revelacion` | Frase cuando se ve la obra completa | 60 caracteres |
| `cierre.llamada` | Invitación final | 60 caracteres |
| `audio` | Opcional. Archivo dentro de `public/`, por ejemplo `obras/cielo/voz.mp3` | MP3 o WAV |

- `x` va de izquierda a derecha; `y`, de arriba hacia abajo.
- La ventana de la obra es casi cuadrada (1080 × 1300). Con `ancho` 28 se ve 28 % del ancho de la foto.
- Haz `rx` y `ry` un poco más grandes que el detalle para no taparlo.
- La nitidez depende de la foto: `ancho` × píxeles de ancho ÷ 100 debería pasar de 500.
- Un reel completo debe durar entre 15 y 30 segundos.

## Cómo escribir los textos

- Di solo lo que se ve en la foto o lo que dice la ficha de la galería. No inventes significados, fechas, premios, biografía ni intenciones del artista. Si hace falta un dato, pídelo.
- La primera escena tiene que dar curiosidad en menos de 3 segundos. Invita a mirar algo: "Mira bien sus ojos."
- Una idea por escena, frases cortas, sin emojis ni signos de exclamación.
- No uses "obra maestra", "única en el mundo" ni promesas de inversión o plusvalía.
- No pongas el precio en el video salvo que te lo pidan: puede cambiar después de publicar.
- Nombres de artista y título, idénticos a la página.

## No hagas esto

- No generes, retoques ni completes la obra con IA. Se usa la foto tal como está.
- No publiques en ninguna red. La persona lo hace.
- No borres archivos de `obras/` o `public/` sin preguntar.
- No subas la versión de Remotion ni instales paquetes sin preguntar.
