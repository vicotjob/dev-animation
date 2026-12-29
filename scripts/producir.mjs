// Uso: npm run cuadricula|revisar|render -- <slug>
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {leerSlug, listarObras, RAIZ, salir, validar} from './comun.mjs';

const [accion, entrada] = process.argv.slice(2);
const slug = leerSlug(entrada);
if (!slug) salir(`Escribe la obra. Ejemplo: npm run ${accion} -- ${listarObras()[0] ?? 'cielo'}`);

// Para la cuadrícula basta la foto; los textos pueden seguir en TODO.
const problemas = validar(slug).filter((p) => accion !== 'cuadricula' || !p.includes('TODO'));
if (problemas.length) salir(`Corrige obras/${slug}.json:\n  - ${problemas.join('\n  - ')}`);

const remotion = (...args) => {
  const extra = process.env.REMOTION_NAVEGADOR ? [`--browser-executable=${process.env.REMOTION_NAVEGADOR}`] : [];
  const cli = path.join(RAIZ, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  const r = spawnSync(process.execPath, [cli, ...args, ...extra], {cwd: RAIZ, stdio: 'inherit'});
  if (r.status !== 0) salir('Remotion no terminó. Si es la primera vez, ejecuta antes: npm install');
};

if (accion === 'cuadricula') {
  remotion('still', `${slug}-cuadricula`, `revision/${slug}-cuadricula.png`);
} else if (accion === 'revisar') {
  remotion('still', `${slug}-hoja`, `revision/${slug}-hoja.png`);
} else if (accion === 'render') {
  remotion('render', slug, `salida/${slug}.mp4`);
  remotion('still', slug, `salida/${slug}-portada.png`, '--frame=60');
} else salir(`Acción desconocida: ${accion}`);
