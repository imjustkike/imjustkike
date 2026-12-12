# Nombres y contratos de datos

Usa inglés y **snake_case** para carpetas, archivos, variables, funciones, props propias, campos de datos, clases CSS, identificadores y propiedades CSS personalizadas. Por ejemplo, `project_card.astro`, `project_id`, `get_projects` y `--text_muted`. Usa plurales para colecciones, verbos para acciones y prefijos `is_`, `has_` o `can_` para booleanos.

Respeta las convenciones de las herramientas. Componentes JSX y tipos usan PascalCase (`ProjectCard`, `Project`). Los hooks usan el prefijo React `use` seguido de mayúscula (`useProjects`). Conserva nombres de APIs, atributos nativos, archivos de configuración obligatorios y variables de entorno en MAYÚSCULAS_CON_GUIONES_BAJOS. Los selectores y nombres de archivos propios siguen en snake_case.

## Datos

- Define el contrato cerca de los datos. Muévelo a `model/` al compartirlo. Prefiere tipos explícitos, propiedades de solo lectura y `as const satisfies` para contenido local.
- Usa identificadores estables, slugs únicos, fechas ISO 8601 y enlaces externos HTTPS. Conserva el orden editorial en arrays. Evita usar índices como claves de React.
- Valida JSON, parámetros y respuestas externas al entrar al módulo. Parte de `unknown`, transforma las claves externas a snake_case y devuelve un modelo interno. Decide cómo representar ausencia, error y colección vacía.
- Mantén una única fuente para cada dato. Pasa solo props serializables a las islas. Mantén credenciales y consultas privadas en el servidor. Todo valor `PUBLIC_` puede quedar expuesto.
- Para artículos o proyectos en Markdown utiliza colecciones de Astro con esquema y separa el contenido de su presentación.
