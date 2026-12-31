import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-experience',
  template: `
    <ol class="jobs">
      @for (e of cv().experiencia; track e.periodo) {
        <li>
          <div class="job-head"><h3>{{ e.empresa }}</h3><span class="meta">{{ e.periodo }}</span></div>
          <p class="role">{{ e.cargo }}</p>
          <ul>@for (l of e.logros; track l) {<li>{{ l }}</li>}</ul>
        </li>
      }
    </ol>
  `,
})
export class Experience { readonly cv = inject(LanguageService).cv; }
