# Portafolio de Joao Nevárez

Portafolio personal de una sola página, hecho con Angular 22. Tiene tema claro y oscuro, y todo el contenido visible sale de un archivo JSON.

## Desarrollo

Requiere Node.js 24.15 o superior.

```bash
npm ci
npm start       # http://localhost:4200
npm run build   # genera dist/portafolio/browser
```

## Editar el contenido

| Qué | Dónde |
|---|---|
| Textos, experiencia, stack y enlaces | `src/app/data/cv.json` (español) y `cv.en.json` (inglés) |
| Orden y visibilidad de las secciones | `secciones` en ambos archivos |
| Campos de cada proyecto | `Proyecto` en `src/app/data/cv.data.ts` |
| Título y descripción para buscadores | `src/index.html` |
| Colores | `src/styles/_tokens.scss` |

La sección Proyectos se muestra cuando tiene `"visible": true` y al menos un proyecto.

## Despliegue

Cada push a `main` publica el sitio en GitHub Pages con `.github/workflows/deploy.yml`. En el repositorio hay que elegir **Settings > Pages > Source: GitHub Actions**.
