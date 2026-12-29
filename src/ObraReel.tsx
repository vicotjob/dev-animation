import React from 'react';
import {AbsoluteFill, Easing, Html5Audio, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {ANCHO, camara, planear, VENTANA, VIAJE} from './camara';
import {MARCA} from './marca';
import {Texto} from './Texto';
import {Trazo} from './Trazo';
import type {Obra} from './tipos';

const {colores} = MARCA;
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Ficha: React.FC<{obra: Obra; local: number}> = ({obra, local}) => {
  const entrada = (n: number): React.CSSProperties => {
    const t = interpolate(local, [12 + n * 6, 28 + n * 6], [0, 1], {...fijo, easing: Easing.out(Easing.cubic)});
    return {opacity: t, transform: `translateY(${(1 - t) * 24}px)`};
  };
  return (
    <div style={{position: 'absolute', left: 90, top: 1080, width: 820, fontFamily: MARCA.sans, color: colores.tinta}}>
      <div style={{...entrada(0), fontSize: 42, fontWeight: 700}}>{obra.artista}</div>
      <div
        style={{
          ...entrada(1),
          fontFamily: MARCA.serif,
          fontWeight: 600,
          fontSize: obra.titulo.length > 22 ? 70 : 92,
          lineHeight: 1.08,
          letterSpacing: '-0.015em',
          marginTop: 6,
        }}
      >
        {obra.titulo}
      </div>
      <div style={{...entrada(2), fontSize: 38, lineHeight: 1.4, color: colores.suave, fontWeight: 500, marginTop: 18}}>
        {obra.tecnica}
        <br />
        {[obra.medidas, obra.edicion].filter(Boolean).join('. ')}
      </div>
      <div style={{...entrada(4), marginTop: 44, fontSize: 46, lineHeight: 1.35, fontWeight: 700}}>
        {obra.cierre.llamada}
      </div>
      <div style={{...entrada(4), fontSize: 36, lineHeight: 1.4, fontWeight: 500, color: colores.suave}}>
        {MARCA.nombre}
        <br />
        {MARCA.direccion}
      </div>
    </div>
  );
};

export const ObraReel: React.FC<{obra: Obra; cuadro?: number}> = ({obra, cuadro}) => {
  const actual = useCurrentFrame();
  const frame = cuadro ?? actual; // `cuadro` fija un momento para la hoja de revisión
  const tramos = planear(obra);
  const indice = Math.max(0, tramos.findLastIndex((t) => frame >= t.inicio));
  const {inicio, duracion} = tramos[indice];
  const local = frame - inicio;
  const rect = camara(tramos, indice, local);

  const total = obra.escenas.length;
  const escena = obra.escenas[indice];
  // 0 = ventana recortada con panel de texto; 1 = obra completa sobre la pared.
  const abierta =
    indice < total
      ? 0
      : indice > total
        ? 1
        : interpolate(local, [0, VIAJE], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});

  return (
    <AbsoluteFill style={{backgroundColor: colores.pared}}>
      <AbsoluteFill style={{clipPath: `inset(${VENTANA * (1 - abierta)}px 0 0 0)`}}>
        <div
          style={{
            position: 'absolute',
            ...rect,
            boxShadow: `0 ${30 * abierta}px ${60 * abierta}px rgba(40, 30, 15, ${0.38 * abierta})`,
          }}
        >
          <Img src={staticFile(obra.imagen.archivo)} style={{width: '100%', height: '100%', display: 'block'}} />
          {escena?.marca ? (
            <Trazo obra={obra} marca={escena.marca} rect={rect} local={local} duracion={duracion} />
          ) : null}
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: ANCHO,
          height: VENTANA,
          backgroundColor: colores.papel,
          transform: `translateY(${-VENTANA * abierta}px)`,
        }}
      />
      {indice <= total ? (
        <Texto
          key={indice}
          texto={escena ? escena.texto : obra.revelacion.texto}
          local={local}
          duracion={duracion}
          retraso={indice === 0 ? 0 : indice === total ? 16 : 8}
        />
      ) : (
        <Ficha obra={obra} local={local} />
      )}
      {obra.audio && cuadro === undefined ? <Html5Audio src={staticFile(obra.audio)} /> : null}
    </AbsoluteFill>
  );
};
