import en from './cv.en.json';
import es from './cv.json';

export type SeccionId = 'sobre' | 'experiencia' | 'stack' | 'proyectos' | 'educacion' | 'contacto';

export interface Proyecto {
  nombre: string;
  problema: string;
  decisiones: string[];
  resultado: string;
  stack: string[];
  demo: string | null;
  repo: string | null;
}

export interface Cv {
  ui: {
    modoOscuro: string; descargarCv: string; contactar: string; fotoDe: string;
    verDemo: string; verCodigo: string; menu: string; tituloPagina: string;
  };
  /** El orden de esta lista es el orden de la página y del menú. */
  secciones: { id: SeccionId; titulo: string; visible: boolean }[];
  perfil: {
    nombre: string; cargo: string; titular: string; propuesta: string;
    ubicacion: string; disponibilidad: string; foto: string; cv: string | null; sobreMi: string[];
  };
  experiencia: { periodo: string; cargo: string; empresa: string; logros: string[] }[];
  stack: { categoria: string; items: string[] }[];
  proyectos: Proyecto[];
  educacion: { titulo: string; centro: string; fecha: string }[];
  idiomas: { idioma: string; nivel: string }[];
  contacto: { titular: string; texto: string; email: string; linkedin: string | null; github: string | null };
}

/** El idioma sale de la URL: `?lang=en` muestra la versión en inglés. */
export const IDIOMA = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';

export const CV: Cv = (IDIOMA === 'en' ? en : es) as Cv;

/** Enlace a una sección que conserva el idioma: con <base href>, un simple "#id" lo perdería. */
export const ancla = (id: string) => `${location.pathname}${location.search}#${id}`;

/** Secciones que se muestran: visibles y, en el caso de Proyectos, con contenido. */
export const SECCIONES = CV.secciones.filter(
  (s) => s.visible && (s.id !== 'proyectos' || CV.proyectos.length > 0),
);
