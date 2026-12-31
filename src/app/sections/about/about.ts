import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-about',
  template: `
    @for (p of cv().perfil.sobreMi; track p) {<p>{{ p }}</p>}
  `,
})
export class About { readonly cv = inject(LanguageService).cv; }
