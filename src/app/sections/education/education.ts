import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-education',
  template: `
    @for (e of cv().educacion; track e.titulo) {
      <div class="job-head"><h3>{{ e.titulo }}</h3><span class="meta">{{ e.fecha }}</span></div>
      <p class="role">{{ e.centro }}</p>
    }
    <dl class="stack">
      @for (i of cv().idiomas; track i.idioma) {<div><dt>{{ i.idioma }}</dt><dd>{{ i.nivel }}</dd></div>}
    </dl>
  `,
})
export class Education { readonly cv = inject(LanguageService).cv; }
