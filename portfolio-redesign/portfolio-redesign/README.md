# Rediseño del portafolio — Héctor Bruña

Paquete de referencia UX/UI para implementar con Claude Code. No es un proyecto React terminado.

## Uso
1. Descomprimí este ZIP dentro del repositorio existente, por ejemplo en `docs/portfolio-redesign/`.
2. Abrí `referencias/index.html` en el navegador para recorrer el prototipo responsive offline. `caso-estudio.html` ejemplifica una página interna.
3. Abrí Claude Code en la raíz del repositorio y pegá el contenido de `PROMPT-CLAUDE.md`. Si usaste otro directorio, ajustá las rutas del prompt.
4. Revisá el diff y ejecutá los checks antes de publicar.

## Archivos
- `PROMPT-CLAUDE.md`: instrucciones completas para implementar el rediseño.
- `especificaciones/design-system.md`: identidad, tokens, layout, accesibilidad y comportamiento.
- `especificaciones/contenido.md`: información profesional inicial y datos a verificar.
- `referencias/index.html`, `caso-estudio.html`, `style.css`: prototipos visuales HTML/CSS, sin dependencias externas.
- `referencias/desktop-hero.png`, `desktop-completo.png`, `mobile-hero.png`, `mobile-completo.png`, `caso-estudio.png`: capturas de los prototipos.

## Alcance y decisiones
Se prioriza un rediseño sobre el repositorio actual, sin imponer migración a Next.js. La dirección visual es Tech Editorial, con negro grafito, acento rojo y monograma HB como alternativa a un retrato. Las representaciones de los proyectos son ilustrativas, no capturas reales: sustituirlas con archivos auténticos del repositorio o screenshots autorizados. El prototipo no incorpora fuentes externas; usa fallbacks locales. Los enlaces de CV, idioma y algunos proyectos son ilustrativos: el producto final debe conectar únicamente destinos verificados. No se inspeccionó la versión en producción en este paquete. No se incluyen datos de contacto inventados, repositorios supuestos ni métricas no verificadas.
