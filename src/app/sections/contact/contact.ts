import { Component } from '@angular/core';
import { CV } from '../../data/cv.data';

@Component({
  selector: 'app-contact',
  template: `
    <p class="lead">{{ cv.contacto.titular }}</p>
    <p>{{ cv.contacto.texto }}</p>
    <p class="links">
      <a [href]="'mailto:' + cv.contacto.email">{{ cv.contacto.email }}</a>
      @if (cv.contacto.linkedin; as url) {<a [href]="url" target="_blank" rel="noopener">LinkedIn</a>}
      @if (cv.contacto.github; as url) {<a [href]="url" target="_blank" rel="noopener">GitHub</a>}
    </p>
  `,
})
export class Contact { readonly cv = CV; }
