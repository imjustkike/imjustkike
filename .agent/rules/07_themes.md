# Temas

- Declara cada paleta en `src/shared/themes/registry.ts`. Usa un identificador snake_case estable. Reserva `system` para la preferencia del dispositivo y conserva las bases `light` y `dark`.
- Para añadir un tema, copia la estructura de `forest`, elige el esquema nativo claro u oscuro y completa todos los colores de `Palette`. Traduce su nombre en `themes` para cada idioma. El selector y el CSS se generan desde el registro.
- Usa variables semánticas en CSS y SVG. Combina `--ink`, `--muted` y `--accent` con `--paper`. Sobre el verde claro `--mint` usa `--on_mint`. Comprueba contraste, foco visible y legibilidad del logo.
- El registro contiene solo valores de confianza definidos en el código. Nunca interpolar datos externos en el estilo en línea. Guarda únicamente el identificador en `portfolio_theme` y valida su existencia antes de aplicarlo.
- Aplica la preferencia en el head antes de pintar. Sin preferencia válida, conserva el comportamiento CSS de `prefers-color-scheme`. Prueba recarga, cambio de idioma, almacenamiento bloqueado y vuelta al sistema.
