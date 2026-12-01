# Design system — HB / Tech Editorial

## Tokens
| Token | Valor | Uso |
|---|---|---|
| background | #0B0D10 | Fondo base |
| surface | #15181E | Tarjetas |
| border | #262B33 | Divisores |
| accent | #EF4444 | CTA, marca, decoración |
| accent-text | #FF7777 | Enlaces y etiquetas pequeñas sobre fondo oscuro |
| text | #F8FAFC | Texto principal |
| muted | #9CA3AF | Descripciones |
| success | #4ADE80 | Estado laboral solo si confirmado |
| button-text | #0B0D10 | Texto sobre acento sólido |

No usar blanco pequeño sobre rojo sin verificar contraste. Chequear estados hover, focus, disabled y texto secundario con contraste WCAG AA. El color no debe ser la única señal de estado.

## Tipografía
- Headings: Space Grotesk, fallback Inter / system sans. H1 fluido `clamp(2.5rem, 5.3vw, 4.8rem)`, peso 700–800 según familia; line-height 1.05–1.15; tracking levemente negativo. H2 32–43 px, H3 20–24 px.
- Body: Inter, fallback system sans. 16–18 px, interlineado 1.6. Evitar párrafos de más de 70 caracteres por línea cuando sea posible.
- Eyebrows y detalles: JetBrains Mono, fallback ui-monospace, 11–13 px; no aplicar a texto extenso ni navegación crítica.
- Cargar fuentes locales/autorizadas y optimizadas, `font-display: swap`; no depender de una CDN sin fallback.

## Layout
Contenedor máximo 1200 px, grid de 12 columnas conceptual desktop. Gutter 24 px; padding lateral 48–80 px desktop según viewport, 16–24 px mobile. Escala de espaciado 4, 8, 12, 16, 24, 32, 48, 64, 80 px. Secciones 64–80 px desktop, 40–52 px mobile. Radios 8–12 px, bordes 1 px. No utilizar sombras densas.

- >=1024: hero 55/45, proyectos 2 columnas, habilidades 3 columnas.
- 768–1023: hero 2 columnas si entra, proyectos 2 columnas, habilidades 2 columnas.
- <768: hero vertical, proyectos 1 columna, habilidades 1–2 si caben; CTA accesible, navegación collapsible. No forzar estos cortes si el contenido necesita cambiar antes.
- Header compacto (64–76 px), enlaces con foco visible y área táctil razonable.

## Componentes y estados
Botón primary: fondo accent, texto oscuro, min-height 44–48 px; secondary: borde visible y fondo transparente. Links con hover y focus que no dependen exclusivamente del color. Cards: imagen 16:9 aproximada, padding 20–24 px, bordes discretos, título/descripción/etiquetas/acciones en ese orden. No convertir toda una card con enlaces internos en un enlace anidado. Etiquetas técnicas sin barras de nivel. Estados loading/error/empty únicamente donde haya datos asíncronos reales. Menú móvil: control con aria-expanded, cierre por Escape, cierre tras navegar y foco visible.

## Motion
Transiciones 150–250 ms, transform/opacity, sin layout thrashing. Hover de tarjeta ≤4 px si se usa. Reveal opcional de 12–20 px; nunca retrasar contenido esencial. `prefers-reduced-motion` desactiva animaciones no esenciales y scroll suave. Nada depende del hover en pantallas táctiles.

## Assets
Capturas reales de los proyectos, recorte consistente y alt descriptivo. Conservar contexto y proporción; no encubrir información privada. Las imágenes dibujadas del prototipo no son capturas de los productos. Monograma HB es un recurso visual alternativo a una foto real. Las capturas PNG son referencias, no assets que deban insertarse como interfaz.
