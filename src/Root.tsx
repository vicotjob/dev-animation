import React, {useEffect, useState} from 'react';
import {Composition, continueRender, delayRender, Folder, Still} from 'remotion';
import {Cuadricula, Hoja, medidasHoja} from './Apoyo';
import {ALTO, ANCHO, duracionTotal, FPS} from './camara';
import {cargarFuentes} from './marca';
import {ObraReel} from './ObraReel';
import type {Obra} from './tipos';

declare const require: {
  context: (ruta: string, sub: boolean, filtro: RegExp) => {keys: () => string[]; (clave: string): unknown};
};

// Cada archivo obras/<slug>.json aparece solo, como un video más.
const archivos = require.context('../obras', false, /\.json$/);
const obras = archivos.keys().map((clave) => archivos(clave) as Obra);

export const Root: React.FC = () => {
  const [espera] = useState(() => delayRender('Cargando tipografías'));
  useEffect(() => {
    cargarFuentes().finally(() => continueRender(espera));
  }, [espera]);

  return (
    <>
      {obras.map((obra) => (
        <Folder key={obra.slug} name={`obra-${obra.slug}`}>
          <Composition
            id={obra.slug}
            component={ObraReel}
            defaultProps={{obra}}
            fps={FPS}
            width={ANCHO}
            height={ALTO}
            durationInFrames={duracionTotal(obra)}
          />
          <Still
            id={`${obra.slug}-cuadricula`}
            component={Cuadricula}
            defaultProps={{obra}}
            width={1600}
            height={Math.round((1600 * obra.imagen.alto) / obra.imagen.ancho)}
          />
          <Still id={`${obra.slug}-hoja`} component={Hoja} defaultProps={{obra}} {...medidasHoja(obra)} />
        </Folder>
      ))}
    </>
  );
};
