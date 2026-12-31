import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { CV, IDIOMA } from './app/data/cv.data';

document.documentElement.lang = IDIOMA;
document.title = CV.ui.tituloPagina;

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
