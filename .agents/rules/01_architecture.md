# Estructura por funcionalidad

Organiza primero por lo que hace el sitio (Screaming Architecture). Aplica Atomic Design dentro de la interfaz de cada funcionalidad. Crea carpetas solo cuando tengan contenido.

| Ruta | Responsabilidad |
| --- | --- |
| `src/pages/` | Rutas de Astro. Componen módulos, pasan parámetros y definen metadatos. |
| `src/layouts/` | Plantillas de documento, idioma, estilos globales y slots. |
| `src/features/profile/` | Presentación personal y tecnologías. |
| `src/features/contact/` | Correo, perfiles sociales y acciones de contacto. |
| `src/shared/ui/` | Componentes genéricos sin conocimientos del portfolio. |
| `src/shared/styles/` | Variables de diseño, tipografía y reglas globales. |
| `public/` | Recursos que se sirven sin transformar. |
| `tests/` | Reglas de arquitectura y pruebas del sitio compilado. |

## Crear una funcionalidad

Por ejemplo, para añadir proyectos crea `src/features/projects/`. Empieza por `data/projects.ts`, añade `ui/molecules/project_card.astro` y `ui/organisms/project_list.astro`. Exporta la lista desde `index.ts` y compón la ruta en `src/pages/`. Si se necesita una ficha dinámica, usa `src/pages/projects/[slug].astro` y genera las rutas estáticas desde datos validados.

Usa `model/` para tipos y reglas de negocio compartidos dentro de la funcionalidad, `data/` para contenido y adaptadores, `lib/` para funciones puras y `hooks/` para hooks de React. Mantén juntos los archivos que cambian por la misma razón.

## Composición visual

- `ui/atoms/` contiene primitivas como etiquetas e iconos.
- `ui/molecules/` combina primitivas para una tarea concreta, como listar tecnologías.
- `ui/organisms/` construye secciones autónomas, como la presentación del perfil.
- `ui/templates/` organiza secciones reutilizables de una funcionalidad cuando varias vistas comparten estructura.
- Promueve una pieza a `shared/` cuando sea genérica y su API pueda mantenerse independiente del dominio.

Prefiere Astro para el HTML estático. Hidrata únicamente las interacciones con React. Usa `client:load` para controles inmediatos y `client:visible` para interacciones fuera de la primera pantalla. Mantén los enlaces operativos sin JavaScript. No importes componentes Astro en React. Usa CSS local en Astro y estilos de React junto al componente con selectores acotados.
