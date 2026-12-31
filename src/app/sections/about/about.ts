import { Component } from '@angular/core';
import { CV } from '../../data/cv.data';

@Component({
  selector: 'app-about',
  template: `
    @for (p of cv.perfil.sobreMi; track p) {<p>{{ p }}</p>}
  `,
})
export class About { readonly cv = CV; }
