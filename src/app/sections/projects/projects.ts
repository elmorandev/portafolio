import { Component } from '@angular/core';
import { CV } from '../../data/cv.data';

@Component({
  selector: 'app-projects',
  template: `
    @for (p of cv.proyectos; track p.nombre) {
      <h3>{{ p.nombre }}</h3>
      <p>{{ p.problema }}</p>
      <ul>@for (d of p.decisiones; track d) {<li>{{ d }}</li>}</ul>
      <p>{{ p.resultado }}</p>
      <p><small>{{ p.stack.join(', ') }}</small></p>
      <p class="links">
        @if (p.demo; as url) {<a [href]="url" target="_blank" rel="noopener">{{ cv.ui.verDemo }}</a>}
        @if (p.repo; as url) {<a [href]="url" target="_blank" rel="noopener">{{ cv.ui.verCodigo }}</a>}
      </p>
    }
  `,
})
export class Projects { readonly cv = CV; }
