import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const salir = (mensaje) => {
  console.error(`\nERROR: ${mensaje}\n`);
  process.exit(1);
};

/** Acepta "flor-y-mariposa" o la dirección completa del producto. */
export const leerSlug = (entrada) => {
  const slug = (entrada ?? '').trim().replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().toLowerCase();
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? slug : null;
};

/** Ancho y alto de un JPG o PNG. Devuelve null si es otro formato. */
export const medirImagen = (b) => {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return {ext: 'png', ancho: b.readUInt32BE(16), alto: b.readUInt32BE(20)};
  }
  if (b.length > 4 && b.readUInt16BE(0) === 0xffd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      if (m === 0xff) { i += 1; continue; }
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
        return {ext: 'jpg', alto: b.readUInt16BE(i + 5), ancho: b.readUInt16BE(i + 7)};
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
};

export const listarObras = () =>
  readdirSync(path.join(RAIZ, 'obras')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));

/** Lista de problemas de una ficha. Vacía = se puede renderizar. */
export const validar = (slug) => {
  const archivo = path.join(RAIZ, 'obras', `${slug}.json`);
  if (!existsSync(archivo)) {
    return [`No existe obras/${slug}.json. Obras disponibles: ${listarObras().join(', ') || 'ninguna'}.`];
  }
  let o;
  try {
    o = JSON.parse(readFileSync(archivo, 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    return [`obras/${slug}.json no es un JSON válido: ${e.message}`];
  }
  const p = [];
  const texto = (v, donde, max) => {
    if (typeof v !== 'string' || !v.trim()) return p.push(`${donde}: falta el texto.`);
    if (/TODO/.test(v)) p.push(`${donde}: todavía tiene un TODO sin resolver.`);
    const largo = v.replaceAll('*', '').length;
    if (max && largo > max) p.push(`${donde}: tiene ${largo} caracteres y el máximo es ${max}.`);
    if ((v.match(/\*/g) ?? []).length % 2) p.push(`${donde}: hay un asterisco sin cerrar.`);
  };
  const numero = (v, donde, min, max) => {
    if (typeof v !== 'number' || v < min || v > max) p.push(`${donde}: debe ser un número entre ${min} y ${max}.`);
  };

  if (o.slug !== slug) p.push(`slug: debe ser "${slug}", igual que el nombre del archivo.`);
  texto(o.artista, 'artista', 40);
  texto(o.titulo, 'titulo', 60);
  texto(o.tecnica, 'tecnica', 90);
  texto(o.medidas, 'medidas', 30);
  if (typeof o.edicion !== 'string') p.push('edicion: usa "" si no aplica.');

  const foto = o.imagen?.archivo && path.join(RAIZ, 'public', o.imagen.archivo);
  if (!foto || !existsSync(foto)) p.push(`imagen.archivo: no existe public/${o.imagen?.archivo}.`);
  else {
    const m = medirImagen(readFileSync(foto));
    if (!m) p.push('imagen.archivo: la foto debe ser JPG o PNG.');
    else if (m.ancho !== o.imagen.ancho || m.alto !== o.imagen.alto)
      p.push(`imagen: las medidas reales son ancho ${m.ancho} y alto ${m.alto}.`);
  }
  if (o.audio && !existsSync(path.join(RAIZ, 'public', o.audio))) p.push(`audio: no existe public/${o.audio}.`);

  if (!Array.isArray(o.escenas) || o.escenas.length < 2 || o.escenas.length > 6) p.push('escenas: usa de 2 a 6.');
  else
    o.escenas.forEach((e, i) => {
      const d = `escena ${i + 1}`;
      texto(e.texto, `${d}, texto`, 60);
      numero(e.segundos, `${d}, segundos`, 1.8, 8);
      numero(e.foco?.x, `${d}, foco.x`, 0, 100);
      numero(e.foco?.y, `${d}, foco.y`, 0, 100);
      numero(e.ancho, `${d}, ancho`, 12, 100);
      if (e.marca) {
        numero(e.marca.x, `${d}, marca.x`, 0, 100);
        numero(e.marca.y, `${d}, marca.y`, 0, 100);
        numero(e.marca.rx, `${d}, marca.rx`, 1, 50);
        numero(e.marca.ry, `${d}, marca.ry`, 1, 50);
      }
    });
  texto(o.revelacion?.texto, 'revelacion.texto', 60);
  numero(o.revelacion?.segundos, 'revelacion.segundos', 2, 8);
  texto(o.cierre?.llamada, 'cierre.llamada', 60);
  numero(o.cierre?.segundos, 'cierre.segundos', 3, 10);
  return p;
};
