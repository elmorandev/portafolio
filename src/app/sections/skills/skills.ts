import { Component } from '@angular/core';
import { CV } from '../../data/cv.data';

@Component({
  selector: 'app-skills',
  template: `
    <dl class="stack">
      @for (g of cv.stack; track g.categoria) {<div><dt>{{ g.categoria }}</dt><dd>{{ g.items.join(', ') }}</dd></div>}
    </dl>
  `,
})
export class Skills { readonly cv = CV; }
