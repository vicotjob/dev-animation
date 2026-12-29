// Uso: npm run nueva -- <slug o dirección del producto>
// Baja la ficha y la foto de galeriavertice.mx y deja un borrador en obras/<slug>.json
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {leerSlug, medirImagen, RAIZ, salir} from './comun.mjs';

const TIENDA = process.env.TIENDA_URL ?? 'https://galeriavertice.mx';

/** Título del catálogo: "Artista – Obra / Técnica – 20 x 15 cm – 1/1" */
export const separarTitulo = (completo, proveedor) => {
  const [antes, ...resto] = completo.split(' / ');
  const [artista, ...obra] = antes.split(/\s+[–—-]\s+/);
  const partes = resto.join(' / ').split(/\s+[–—-]+\s+/).map((s) => s.trim());
  const medidas = completo.match(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)(?:\s*[x×]\s*(\d+(?:[.,]\d+)?))?\s*cm/i);
  const edicion = completo.match(/(?:^|\s)((?:P\.?T\.?|P\.?A\.?)\s*)?(\d+\/\d+)\s*$/i);
  const tecnica = (partes[0] ?? '')
    .replace(/\s+/g, ' ')
    .replace(/\.\s+sobre/i, ' sobre')
    .replace(/\s+sobre\s*-?$/i, '')
    .replace(/sobre (Papel|Tela|Madera)$/, (t) => t.toLowerCase());
  return {
    artista: obra.length ? artista.trim() : proveedor,
    titulo: (obra.join(' - ') || antes).trim(),
    tecnica: tecnica ? tecnica[0].toUpperCase() + tecnica.slice(1) : 'TODO: técnica',
    medidas: medidas ? `${medidas.slice(1).filter(Boolean).join(' × ')} cm` : 'TODO: medidas',
    edicion: !edicion
      ? ''
      : edicion[2] === '1/1' && !edicion[1]
        ? 'Pieza única'
        : `${edicion[1] ? 'Prueba' : 'Edición'} ${(edicion[1] ?? '') + edicion[2]}`,
  };
};

const pedir = async (url) => {
  const r = await fetch(url).catch((e) => salir(`No pude conectarme a ${url} (${e.cause?.code ?? e.message}).`));
  if (r.status === 404) salir(`No encontré esa obra: ${url}`);
  if (!r.ok) salir(`${url} respondió con el código ${r.status}.`);
  return r;
};

const principal = async () => {
  const slug = leerSlug(process.argv[2]);
  if (!slug) salir('Escribe la obra. Ejemplo: npm run nueva -- https://galeriavertice.mx/products/cielo');
  const ficha = path.join(RAIZ, 'obras', `${slug}.json`);
  if (existsSync(ficha)) salir(`obras/${slug}.json ya existe. Edítalo, o bórralo si quieres empezar de cero.`);

  const {product: producto} = await (await pedir(`${TIENDA}/products/${slug}.json`)).json();
  const fuente = producto.images?.[0]?.src;
  if (!fuente) salir('Esta obra no tiene foto en la página.');

  // format=jpg: algunas fotos del catálogo están en HEIC y así llegan convertidas.
  const url = new URL(fuente);
  url.searchParams.set('width', '3000');
  url.searchParams.set('format', 'jpg');
  const foto = Buffer.from(await (await pedir(url)).arrayBuffer());
  const medida = medirImagen(foto);
  if (!medida) salir('La foto no llegó como JPG o PNG. Descárgala a mano y conviértela.');

  const archivo = `obras/${slug}/obra.${medida.ext}`;
  mkdirSync(path.join(RAIZ, 'public', 'obras', slug), {recursive: true});
  writeFileSync(path.join(RAIZ, 'public', archivo), foto);

  const datos = separarTitulo(producto.title, producto.vendor);
  const detalle = (n) => ({texto: `TODO: detalle ${n}`, segundos: 2.8, foco: {x: 50, y: 50}, ancho: 40});
  writeFileSync(
    ficha,
    JSON.stringify(
      {
        slug,
        url: `https://galeriavertice.mx/products/${slug}`,
        ...datos,
        imagen: {archivo, ancho: medida.ancho, alto: medida.alto},
        escenas: [detalle(1), detalle(2), detalle(3)],
        revelacion: {texto: 'TODO: frase para la obra completa', segundos: 3.6},
        cierre: {llamada: 'Conócela en galeriavertice.mx', segundos: 4.6},
      },
      null,
      2,
    ) + '\n',
  );
  console.log(`\nListo: obras/${slug}.json y public/${archivo} (${medida.ancho} × ${medida.alto} px)`);
  console.log(`Compara estos datos con la página: ${Object.values(datos).filter(Boolean).join(' | ')}`);
  if (medida.ancho < 1600) console.log('AVISO: la foto es chica. No uses "ancho" menor a 40 o se verá borrosa.');
  console.log(`Sigue: npm run cuadricula -- ${slug}\n`);
};

if (process.argv[1] && path.basename(process.argv[1]) === 'nueva-obra.mjs') await principal();
