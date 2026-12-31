import { Injectable, computed, effect, signal } from '@angular/core';
import { CONTENIDO, Idioma } from '../data/cv.data';

const KEY = 'idioma';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly state = signal<Idioma>(this.initial());
  readonly idioma = this.state.asReadonly();
  readonly cv = computed(() => CONTENIDO[this.idioma()]);

  /** Secciones que se muestran: visibles y, en el caso de Proyectos, con contenido. */
  readonly secciones = computed(() =>
    this.cv().secciones.filter((s) => s.visible && (s.id !== 'proyectos' || this.cv().proyectos.length > 0)),
  );

  constructor() {
    effect(() => {
      document.documentElement.lang = this.idioma();
      document.title = this.cv().ui.tituloPagina;
    });
  }

  set(idioma: Idioma) {
    this.state.set(idioma);
    try { localStorage.setItem(KEY, idioma); } catch {}
  }

  private initial(): Idioma {
    try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'es'; } catch { return 'es'; }
  }
}
