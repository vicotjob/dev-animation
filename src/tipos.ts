/** Todas las posiciones van en porcentaje (0 a 100) de la foto de la obra. */
export type Punto = {x: number; y: number};

export type Escena = {
  /** Texto en pantalla. Lo que va entre *asteriscos* sale en color de acento. */
  texto: string;
  /** Duración en segundos. */
  segundos: number;
  /** Punto de la foto al que mira la cámara. */
  foco: Punto;
  /** Qué porcentaje del ancho de la foto se ve. Menor = más cerca. */
  ancho: number;
  /** Trazo a mano alrededor de un detalle (opcional). */
  marca?: Punto & {rx: number; ry: number};
};

export type Obra = {
  slug: string;
  url: string;
  artista: string;
  titulo: string;
  tecnica: string;
  medidas: string;
  edicion: string;
  imagen: {archivo: string; ancho: number; alto: number};
  /** Audio opcional dentro de public/, por ejemplo "obras/mi-obra/voz.mp3". */
  audio?: string;
  escenas: Escena[];
  /** Momento en que se ve la obra completa. */
  revelacion: {texto: string; segundos: number};
  /** Ficha final con los datos de la galería. */
  cierre: {llamada: string; segundos: number};
};
