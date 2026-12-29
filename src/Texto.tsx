import React from 'react';
import {Easing, interpolate} from 'remotion';
import {MARCA} from './marca';

const suave = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)} as const;

/** Texto que entra palabra por palabra. *así* se pinta en color de acento. */
export const Texto: React.FC<{texto: string; local: number; duracion: number; retraso?: number}> = ({
  texto,
  local,
  duracion,
  retraso = 6,
}) => {
  const limpio = texto.replaceAll('*', '');
  let acento = false;
  const palabras = texto.split(/\s+/).filter(Boolean).map((cruda) => {
    if (cruda.startsWith('*')) acento = true;
    const palabra = {texto: cruda.replaceAll('*', ''), acento};
    if (/\*[^*]*$/.test(cruda.slice(1))) acento = false;
    return palabra;
  });
  const salida = interpolate(local, [duracion - 6, duracion], [1, 0], suave);
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        width: 860,
        top: 230,
        height: 340,
        display: 'flex',
        alignItems: 'flex-end',
        opacity: salida,
      }}
    >
      <div
        style={{
          fontFamily: MARCA.serif,
          fontWeight: 600,
          fontSize: limpio.length > 34 ? 84 : 100,
          lineHeight: 1.08,
          letterSpacing: '-0.015em',
          color: MARCA.colores.tinta,
          textWrap: 'balance',
        }}
      >
        {palabras.map((p, i) => {
          const t = interpolate(local, [retraso + i * 5, retraso + i * 5 + 10], [0, 1], suave);
          return (
            <React.Fragment key={i}>
              <span
                style={{
                  display: 'inline-block',
                  opacity: t,
                  transform: `translateY(${(1 - t) * 26}px)`,
                  color: p.acento ? MARCA.colores.oro : undefined,
                }}
              >
                {p.texto}
              </span>{' '}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
