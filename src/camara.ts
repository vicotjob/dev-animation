import {Easing, interpolate} from 'remotion';
import type {Obra, Punto} from './tipos';

export const FPS = 30;
export const ANCHO = 1080;
export const ALTO = 1920;
/** Borde superior de la ventana de la obra; arriba queda el panel de texto. */
export const VENTANA = 620;
/** Cuadros que tarda la cámara en ir de una escena a otra. */
export const VIAJE = 22;

export type Rect = {left: number; top: number; width: number; height: number};

const limitar = (inicio: number, largo: number, min: number, max: number) =>
  largo >= max - min
    ? Math.min(min, Math.max(max - largo, inicio))
    : min + (max - min - largo) / 2;

/** Rectángulo de la foto para que `foco` quede al centro de la ventana. */
const acercar = (obra: Obra, foco: Punto, ancho: number): Rect => {
  const width = ANCHO / (ancho / 100);
  const height = (width * obra.imagen.alto) / obra.imagen.ancho;
  return {
    width,
    height,
    left: limitar(ANCHO / 2 - (foco.x / 100) * width, width, 0, ANCHO),
    top: limitar((VENTANA + ALTO) / 2 - (foco.y / 100) * height, height, VENTANA, ALTO),
  };
};

/** La foto completa dentro de una caja. */
const encajar = (obra: Obra, caja: Rect, alinear: 'centro' | 'abajo-izquierda'): Rect => {
  const escala = Math.min(caja.width / obra.imagen.ancho, caja.height / obra.imagen.alto);
  const width = obra.imagen.ancho * escala;
  const height = obra.imagen.alto * escala;
  return alinear === 'centro'
    ? {width, height, left: caja.left + (caja.width - width) / 2, top: caja.top + (caja.height - height) / 2}
    : {width, height, left: caja.left, top: caja.top + caja.height - height};
};

const mezclar = (a: Rect, b: Rect, t: number): Rect => ({
  left: a.left + (b.left - a.left) * t,
  top: a.top + (b.top - a.top) * t,
  width: a.width + (b.width - a.width) * t,
  height: a.height + (b.height - a.height) * t,
});

export type Tramo = {inicio: number; duracion: number; desde: Rect; hasta: Rect};

/** Un tramo por escena, más la revelación y el cierre. */
export const planear = (obra: Obra): Tramo[] => {
  let inicio = 0;
  const tramo = (segundos: number, desde: Rect, hasta: Rect): Tramo => {
    const duracion = Math.round(segundos * FPS);
    const t = {inicio, duracion, desde, hasta};
    inicio += duracion;
    return t;
  };
  const completa = encajar(obra, {left: 80, top: 640, width: 920, height: 960}, 'centro');
  const ficha = encajar(obra, {left: 90, top: 260, width: 820, height: 760}, 'abajo-izquierda');
  return [
    ...obra.escenas.map((e) =>
      tramo(e.segundos, acercar(obra, e.foco, e.ancho * 1.07), acercar(obra, e.foco, e.ancho)),
    ),
    tramo(obra.revelacion.segundos, completa, completa),
    tramo(obra.cierre.segundos, ficha, ficha),
  ];
};

export const duracionTotal = (obra: Obra) =>
  planear(obra).reduce((suma, t) => suma + t.duracion, 0);

/** Posición de la foto en un cuadro dado. */
export const camara = (tramos: Tramo[], indice: number, local: number): Rect => {
  const {desde, hasta, duracion} = tramos[indice];
  const deriva = mezclar(desde, hasta, interpolate(local, [0, duracion], [0, 1]));
  if (indice === 0) return deriva;
  const viaje = interpolate(local, [0, VIAJE], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  return mezclar(tramos[indice - 1].hasta, deriva, viaje);
};
