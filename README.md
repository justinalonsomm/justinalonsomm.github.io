# Justin Martínez — Portafolio

CV web personal. Sitio estático (HTML, CSS y JavaScript) publicado con GitHub Pages.

- Contenido editable: `js/data.js` (proyectos y malla curricular) e `index.html` (textos).
- Estilos: `css/style.css` · Animaciones: `js/main.js` (GSAP + ScrollTrigger + Lenis).
- Vista local: `python -m http.server` dentro de esta carpeta.

## CV en PDF
- Fuente: `cv-source/cv.html` (textos en inglés y español dentro del mismo archivo).
- Para regenerar: abrir `cv-source/cv.html?lang=en` o `?lang=es` desde un servidor local e imprimir a PDF (A4, sin márgenes), o con Chrome sin interfaz:
  `chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/docs/Justin-Martinez-CV-EN.pdf "http://localhost:5190/cv-source/cv.html?lang=en"`
