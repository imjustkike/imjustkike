# Dependencias e importaciones

1. Ordena primero módulos de Node, luego dependencias externas, alias internos, rutas relativas y estilos. Separa grupos con una línea vacía. Usa `import type` para tipos.
2. En páginas importa la API pública por nombre, por ejemplo `import { ProfileHero } from '@features/profile'`. Cada `index.ts` enumera sus exportaciones. Evita `export *` y las rutas internas desde fuera del módulo.
3. Dentro de una funcionalidad utiliza rutas relativas para sus propios archivos. Evita importar su propio `index.ts`. Usa `@shared/` para piezas comunes y `@layouts/` para las plantillas de página. Declara los alias en `tsconfig.json`.
4. Las funcionalidades dependen de sí mismas y de `shared`. Para conectar dos funcionalidades, compón sus APIs en la página y pasa datos por props. Los layouts pueden usar otros layouts y piezas compartidas. Shared solo depende de shared y librerías externas.
5. Cada componente puede usar componentes de niveles inferiores. Una molécula puede usar átomos. Un organismo puede usar moléculas y átomos. Evita ciclos y dependencias de UI en el modelo o los datos.
6. Importa las islas React directamente desde una API que pueda cargarse en el navegador. Mantén fuera de esa API cualquier módulo de servidor o componente Astro. Separa las entradas si una funcionalidad mezcla ambos entornos.

`npm test` comprueba nombres de rutas y límites básicos de importaciones literales. Revisa manualmente importaciones dinámicas, ciclos y separación cliente-servidor.
