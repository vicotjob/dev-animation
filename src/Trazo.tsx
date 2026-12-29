import React from 'react';
import {Easing, interpolate} from 'remotion';
import type {Rect} from './camara';
import {MARCA} from './marca';
import type {Escena, Obra} from './tipos';

/** Elipse imperfecta de vuelta y pico, como hecha con lápiz de color. */
const trazo = (cx: number, cy: number, rx: number, ry: number) => {
  const pasos = 90;
  const puntos = Array.from({length: pasos + 1}, (_, i) => {
    const t = i / pasos;
    const angulo = -2.3 + t * Math.PI * 2 * 1.12;
    const radio = 0.97 + 0.07 * t + 0.018 * Math.sin(angulo * 2 + 1);
    return `${(cx + rx * radio * Math.cos(angulo)).toFixed(1)} ${(cy + ry * radio * Math.sin(angulo)).toFixed(1)}`;
  });
  return `M ${puntos.join(' L ')}`;
};

export const Trazo: React.FC<{
  obra: Obra;
  marca: NonNullable<Escena['marca']>;
  rect: Rect;
  local: number;
  duracion: number;
}> = ({obra, marca, rect, local, duracion}) => {
  const {ancho, alto} = obra.imagen;
  const avance = interpolate(local, [20, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const opacidad = interpolate(local, [duracion - 7, duracion], [1, 0], {extrapolateLeft: 'clamp'});
  if (avance === 0) return null;
  return (
    <svg
      viewBox={`0 0 ${ancho} ${alto}`}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', opacity: opacidad}}
    >
      <path
        d={trazo((marca.x / 100) * ancho, (marca.y / 100) * alto, (marca.rx / 100) * ancho, (marca.ry / 100) * alto)}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - avance}
        fill="none"
        stroke={MARCA.colores.lapiz}
        strokeWidth={(10 * ancho) / rect.width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
