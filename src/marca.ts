import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/figtree';

/** Identidad de la galería. Un cambio aquí se aplica a todos los videos. */
export const MARCA = {
  nombre: 'Galería Vértice',
  direccion: 'Vidrio 1524, Col. Americana, Guadalajara',
  sitio: 'galeriavertice.mx',
  colores: {
    papel: '#F1ECE1',
    pared: '#DCD5C6',
    tinta: '#1B1917',
    suave: '#6A6257',
    oro: '#8A6A1F',
    lapiz: '#C23B22',
  },
  serif: '"Bodoni Moda Variable", Georgia, serif',
  sans: '"Figtree Variable", Arial, sans-serif',
};

export const cargarFuentes = () =>
  Promise.all([
    document.fonts.load(`600 96px ${MARCA.serif}`, 'Aáñ¿1'),
    document.fonts.load(`500 36px ${MARCA.sans}`, 'Aáñ¿1'),
    document.fonts.load(`700 36px ${MARCA.sans}`, 'Aáñ¿1'),
  ]);
