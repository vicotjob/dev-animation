import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ALTO, ANCHO, FPS, planear} from './camara';
import {MARCA} from './marca';
import {ObraReel} from './ObraReel';
import type {Obra} from './tipos';

/** Foto con regla de 0 a 100 en cada eje, para leer coordenadas. */
export const Cuadricula: React.FC<{obra: Obra}> = ({obra}) => (
  <AbsoluteFill>
    <Img src={staticFile(obra.imagen.archivo)} style={{width: '100%', height: '100%'}} />
    {Array.from({length: 19}, (_, i) => (i + 1) * 5).map((n) => {
      const fuerte = n % 10 === 0;
      const linea = fuerte ? 'rgba(194, 59, 34, .85)' : 'rgba(194, 59, 34, .35)';
      const rotulo: React.CSSProperties = {
        position: 'absolute',
        background: '#fff',
        color: '#000',
        font: `700 22px ${MARCA.sans}`,
        padding: '2px 6px',
      };
      return (
        <React.Fragment key={n}>
          <div style={{position: 'absolute', left: `${n}%`, top: 0, bottom: 0, width: 2, background: linea}} />
          <div style={{position: 'absolute', top: `${n}%`, left: 0, right: 0, height: 2, background: linea}} />
          {fuerte ? (
            <>
              <div style={{...rotulo, left: `${n}%`, top: 0}}>x {n}</div>
              <div style={{...rotulo, left: 0, top: `${n}%`}}>y {n}</div>
            </>
          ) : null}
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

const MINI = 0.3;
const COLUMNAS = 4;

export const medidasHoja = (obra: Obra) => ({
  width: COLUMNAS * (ANCHO * MINI + 20) + 20,
  height: Math.ceil((obra.escenas.length + 2) / COLUMNAS) * (ALTO * MINI + 70) + 20,
});

/** Hoja de contacto: un cuadro de cada escena, ya con texto y trazo. */
export const Hoja: React.FC<{obra: Obra}> = ({obra}) => (
  <AbsoluteFill
    style={{
      background: '#fff',
      padding: 20,
      display: 'grid',
      gridTemplateColumns: `repeat(${COLUMNAS}, ${ANCHO * MINI}px)`,
      gap: 20,
      alignContent: 'start',
    }}
  >
    {planear(obra).map((t, i) => (
      <div key={i}>
        <div style={{height: 50, font: `700 24px/50px ${MARCA.sans}`, color: '#000'}}>
          {i < obra.escenas.length ? `Escena ${i + 1}` : i === obra.escenas.length ? 'Obra completa' : 'Cierre'}
          {`, ${(t.duracion / FPS).toFixed(1)} s`}
        </div>
        <div style={{position: 'relative', width: ANCHO * MINI, height: ALTO * MINI, overflow: 'hidden'}}>
          <div style={{position: 'absolute', width: ANCHO, height: ALTO, transform: `scale(${MINI})`, transformOrigin: '0 0'}}>
            <ObraReel obra={obra} cuadro={t.inicio + t.duracion - 9} />
          </div>
        </div>
      </div>
    ))}
  </AbsoluteFill>
);
