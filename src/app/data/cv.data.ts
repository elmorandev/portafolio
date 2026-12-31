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
    verDemo: string; verCodigo: string; menu: string; idioma: string; marca: string; tituloPagina: string;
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

export type Idioma = 'es' | 'en';

export const CONTENIDO: Record<Idioma, Cv> = { es: es as Cv, en: en as Cv };
