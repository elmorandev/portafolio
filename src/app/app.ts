import { Component, inject } from '@angular/core';
import { ThemeService } from './core/theme.service';
import { CV, IDIOMA, SECCIONES, ancla } from './data/cv.data';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Education } from './sections/education/education';
import { Skills } from './sections/skills/skills';
import { Projects } from './sections/projects/projects';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Hero, About, Experience, Education, Skills, Projects, Contact],
  templateUrl: './app.html',
})
export class App {
  readonly theme = inject(ThemeService);
  readonly secciones = SECCIONES;
  readonly cv = CV;
  readonly ancla = ancla;
  readonly otroIdioma = IDIOMA === 'en'
    ? { codigo: 'es', nombre: 'Español', url: location.pathname }
    : { codigo: 'en', nombre: 'English', url: `${location.pathname}?lang=en` };
}
