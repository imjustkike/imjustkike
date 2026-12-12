# Marca e iconos

- Conserva las siluetas de KIKE en `public/brand/logo_dark.svg` y `logo_light.svg`. El nombre indica el color del dibujo. Usa `var(--logo)` para que el registro elija la variante según el fondo. Da al enlace de inicio el nombre accesible de la marca.
- El favicon de `public/favicon.svg` conserva la geometría del antiguo `public/vite.svg`. Mantén el verde claro y el contorno oscuro legibles a 16 y 32 px. Los recursos del README se mantienen independientes.
- Usa `Icon` desde `@shared/ui/atoms/icon` tanto en Astro como en React. Ejemplo: `<Icon name="content_copy" size={20} />`. Los iconos son decorativos y heredan el color del texto. Todo botón sin texto visible necesita una etiqueta traducida.
- Añade solo los trazados de Google Material Icons que utilices, normalizados a 24 × 24, con clave snake_case en `paths`. Conserva la atribución, la procedencia y la licencia en `public/licenses/material_icons.txt`. Evita descargar una fuente completa para mostrar unos pocos símbolos.
