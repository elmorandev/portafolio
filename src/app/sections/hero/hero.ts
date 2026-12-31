import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-hero',
  template: `
    <section id="inicio" class="hero">
      <div>
        <h1>{{ cv().perfil.nombre }}</h1>
        <p class="role">{{ cv().perfil.cargo }}</p>
        <p class="lead">{{ cv().perfil.titular }}</p>
        <p>{{ cv().perfil.propuesta }}</p>
        <p class="links">
          @if (cv().perfil.cv; as pdf) {<a class="btn" [href]="pdf" download>{{ cv().ui.descargarCv }}</a>}
          <a href="#contacto">{{ cv().ui.contactar }}</a>
        </p>
        <p class="meta">{{ cv().perfil.ubicacion }} · {{ cv().perfil.disponibilidad }}</p>
      </div>
      <img [src]="cv().perfil.foto" alt="{{ cv().ui.fotoDe }} {{ cv().perfil.nombre }}" width="128" height="128">
    </section>
  `,
})
export class Hero { readonly cv = inject(LanguageService).cv; }
