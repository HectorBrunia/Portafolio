# Prompt para Claude Code — Rediseño integral del portafolio

Actuá como Senior Frontend Engineer y UX/UI Designer especializado en portafolios de software engineers, accesibilidad, responsive design y performance. Tu tarea es IMPLEMENTAR el rediseño del portafolio de Héctor Bruña en el repositorio actual, no limitarte a dar consejos, generar un plan o copiar un mockup estático.

## 1. Contexto y referencias

Sitio actual: https://hectorb.netlify.app/
Perfil: Técnico Universitario en Desarrollo de Aplicaciones Informáticas (UNICEN), Full Stack Developer con experiencia freelance y práctica profesional, y formación en AI Engineering. El objetivo principal es conseguir entrevistas y facilitar la evaluación de recruiters y líderes técnicos. El sitio debe comunicar rol, experiencia, stack, evidencia de proyectos y acceso al CV desde el primer viewport o muy cerca de él.

Leé todos los archivos de `docs/portfolio-redesign/` (si están en otra ruta, localizalos):
- `referencias/index.html` y `style.css`: referencia de composición, jerarquía y estilo.
- `referencias/caso-estudio.html`: diseño de página interna.
- `referencias/*.png`: capturas desktop/mobile y caso de estudio.
- `especificaciones/design-system.md` y `especificaciones/contenido.md`: especificación funcional y contenido preliminar.

Los mockups son una guía de alta fidelidad, no código de producción ni una obligación pixel-perfect. Las ilustraciones de las apps son placeholders; NO presentarlas como capturas auténticas. Usá imágenes reales existentes en el repo; si no hay, creá un placeholder neutro, sin inventar interfaces o resultados. Usá un retrato existente solo si está autorizado y disponible; si no, mantené el monograma HB. El diseño final debe sentirse premium, editorial, técnico y humano, no una plantilla genérica de IA.

## 2. Inspección inicial y decisiones de ingeniería

Antes de editar: inspeccioná package.json, lockfile, árbol de rutas, componentes, estilos, configuración de build/deploy de Netlify, assets, CV, información de proyectos, idiomas existentes, README y estado de git. Identificá scripts disponibles y errores de base. No sobrescribas modificaciones del usuario ni elimines contenido útil sin trasladarlo o justificarlo. Conservá las URLs públicas y comportamiento existente que tengan valor. No expongas secretos ni variables privadas.

Mantené el stack actual si es viable (React/Vite, Tailwind y Framer Motion si ya existen). Usá TypeScript si el proyecto ya lo usa o si su adopción incremental es segura; no migres todo a Next.js solo por estética. Si una migración arquitectónica importante resulta necesaria, documentá la razón y evitá hacerla sin aprobación. Reutilizá dependencias, evitá sumar bibliotecas innecesarias. Usá componentes semánticos, datos centralizados y tipados cuando corresponda. No conviertas el prototipo HTML en un bloque literal ni implementes toda la aplicación en un único componente.

## 3. Dirección visual

Estilo Tech Editorial: fondo #0B0D10, superficies #15181E, divisores #262B33, acento #EF4444, acento de texto #FF7777, títulos #F8FAFC y texto secundario #9CA3AF. Space Grotesk para headings, Inter para cuerpo y JetBrains Mono para etiquetas; fallbacks adecuados y fuentes optimizadas (no bloquear el contenido). No uses degradados excesivos, glassmorphism global, partículas densas, efectos neón en todo el sitio, texto rotativo ni carruseles para contenido esencial. Usá espacios amplios, bordes de 1 px, radios de 8–12 px, alineaciones consistentes y profundidad sutil. Usá rojo para CTA y jerarquía, no para texto de contraste insuficiente. Tomá decisiones de layout siguiendo las capturas, manteniendo coherencia en todas las resoluciones.

## 4. Arquitectura de información y comportamiento

Implementá una landing principal con navegación por anclas y rutas de casos de estudio. Orden: navbar, hero, stack resumido, proyectos destacados, experiencia, stack ampliado, sobre mí y formación, contacto, footer.

### Navbar
Monograma HB., enlaces a Proyectos, Experiencia, Stack, Sobre mí y acceso visible al CV. Sticky si no perjudica la altura disponible; sección activa, navegación accesible con teclado y menú mobile que se cierra al elegir opción o presionar Escape. Evitá que el header tape las anclas. Selector ES/EN funcional si se incorpora (ver i18n).

### Hero
Mostrar nombre, rol Full Stack Developer y AI Engineering como competencia complementaria. H1 editorial orientado a lo que construye: «Desarrollo software que resuelve.» o copy equivalente. Breve propuesta de valor; CTA primario Ver proyectos y secundario Descargar CV. Enlaces de LinkedIn/GitHub/contacto solo con URLs verificadas. Disponibilidad laboral solo si está confirmada. Columna gráfica con retrato existente o monograma sobre una cuadrícula y luz ambiental suave. No sacrifiques la legibilidad por la decoración. En mobile, primero contenido y CTAs, luego gráfico compacto.

### Proyectos destacados
Cuadrícula de 2 columnas desktop y 1 en mobile, sin carrusel. Orden inicial: Ares Steel Frame, Tranquiliza.360°, AI Gym Coach, NightSus. Cada tarjeta debe tener imagen auténtica o placeholder neutro, categoría, nombre, descripción breve, stack relevante y enlace a caso de estudio; demo/repositorio solo si existen y se pueden verificar. Distinguir cliente, práctica profesional y proyecto personal/formativo. No inventar GitHub, URLs ni resultados cuantitativos. Si faltan proyectos o contenido, mantener datos existentes y registrar pendientes. Si hay más proyectos, usar sección secundaria compacta; filtro solo cuando aporte valor.

### Casos de estudio
Creá una plantilla reusable con rutas del tipo `/projects/:slug` adaptadas al router existente. Contenido: resumen, rol, periodo cuando se conoce, stack, imagen real, problema, solución, contribución individual, decisiones técnicas, arquitectura (solo si verificable), resultados/entregables sin métricas falsas, demo y repo condicionales, enlace de regreso y navegación hacia otros proyectos. Cada ruta debe soportar recarga y acceso directo en Netlify. Configurá redirects de SPA solo si el framework los requiere, preservando las reglas existentes. No mostrar repositorios privados sin autorización.

### Experiencia / Stack / Formación
Timeline compacto con fechas y contribuciones. Bento grid accesible con Frontend, Backend, AI Engineering, Databases, Dev Tools y Testing. No barras de porcentaje; distinguir niveles básicos cuando corresponda y no presentar conocimientos como experiencia profesional sin evidencia. Sobre mí breve, con título TUDAI y AI Engineering Coderhouse. Usar certificados reales y enlaces solo si existen.

### Contacto
CTA final claro y simple, LinkedIn, GitHub y correo verificados; botón de copiar correo solo si se dispone del dato, feedback accesible mediante aria-live, y fallback mailto. CV actualizado disponible desde navbar y hero. Si falta el PDF, no generar un CV ficticio: ocultar acción de descarga o mostrar alternativa verificada y documentar el pendiente. No agregar chatbot, terminal, formulario con backend ni analítica sin necesidad; quedan para una segunda etapa.

## 5. Responsive, accesibilidad, motion y i18n

- Verificar 320, 375, 390, 768, 1024 y 1440 px; sin overflow horizontal. Máximo de contenido 1200 px; márgenes 16–24 px mobile y 48–80 px desktop. Botones cómodos de tocar (objetivo 44 px). Layout fluido, no alturas rígidas que corten textos.
- HTML semántico, landmarks, skip link, jerarquía correcta de headings (un H1 por página), textos alternativos, foco visible, contraste WCAG AA, no depender solo del color. No anidar enlaces/botones. Menú con aria-expanded, gestión razonable de foco y cierre. Iconos decorativos aria-hidden. Validar con teclado y screen reader cuando esté disponible.
- Motion discreto: 150–250 ms, desplazamientos 12–20 px, hover solo como complemento; no ocultar contenido hasta que una animación corra. Respetar prefers-reduced-motion. Evitar dependencias y efectos costosos.
- Implementar ES/EN si es viable con el código existente, mediante diccionarios centralizados sin strings duplicadas. Traducir navegación, páginas y metadatos; persistir preferencia y sincronizar atributo lang. No incluir selector que no funcione. Verificar traducciones y mantener el contenido profesional consistente.

## 6. Performance y SEO

- Usar imágenes optimizadas (WebP/AVIF cuando sea posible), srcset/sizes si corresponde, width/height o aspect-ratio para estabilidad; lazy loading solo debajo del fold, no para LCP. Minimizar JS y evitar animaciones pesadas. Mantener navegación rápida.
- Titles y descriptions por página, Open Graph, canonical coherente con URL real, favicon, robots y sitemap apropiados para el framework. JSON-LD Person si hay datos confirmados. No inventar URLs ni afirmar que una SPA tiene prerenderizado si no lo tiene.
- Objetivos, no resultados garantizados: Lighthouse performance ≥90 y accesibilidad ≥95, LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms en campo cuando haya mediciones suficientes. No reportar puntajes si no ejecutaste las mediciones.

## 7. Implementación y verificación

1. Inspeccionar repositorio y definir un plan breve con los archivos a modificar; inmediatamente pasar a implementar.
2. Establecer tokens CSS/Tailwind y layout base; reutilizar componentes existentes útiles. Centralizar los datos de proyectos/experiencia/traducciones. Implementar navegación, hero y cards.
3. Implementar casos de estudio, experiencia, stack, formación y contacto. Conectar rutas, CV y enlaces verificados. Revisar mobile, accesibilidad y SEO.
4. Ejecutar los scripts disponibles de lint, typecheck, test y build con el gestor del repo. Corregir errores introducidos. Agregar pruebas focalizadas donde exista infraestructura (menú mobile, navegación, render de datos, idioma, acciones de contacto). Si hay Playwright/Cypress o browser disponible, revisar desktop y mobile, navegación y enlaces; capturar screenshots. Si no podés ejecutar algo, declaralo explícitamente.
5. Revisar git diff, rutas de deploy y regresiones. No hacer commit, push ni deploy sin pedido explícito. No hacer cambios destructivos.

## 8. Definition of Done

- [ ] UI coherente con referencias, responsive y sin scroll horizontal en tamaños probados.
- [ ] Rol, propuesta de valor, proyectos y CV/contacto accesibles rápidamente.
- [ ] Proyectos principales en grilla, con detalles independientes y navegación directa.
- [ ] Datos y enlaces reales; placeholders identificados; sin funcionalidades decorativas rotas.
- [ ] Navegación por teclado, focus visible y reduced motion; contraste verificado.
- [ ] Build exitoso y checks disponibles ejecutados; explicar excepciones.
- [ ] Configuración de Netlify preservada y rutas internas funcionales.
- [ ] SEO y assets revisados, idioma funcional si se incorpora.

Al terminar, entregá un resumen conciso de cambios implementados, archivos clave, decisiones de arquitectura, comandos ejecutados y resultados reales, capturas si están disponibles, limitaciones y pendientes de contenido. No te limites a responder con fragmentos de código: editá el repositorio y completá el trabajo hasta donde el entorno lo permita.
