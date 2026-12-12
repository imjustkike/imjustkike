# Flujo de trabajo

- Inspecciona `git status` y preserva cambios ajenos. Evita editar archivos generados, el README del perfil o sus recursos.
- Mantén TypeScript estricto. Evita `any`, aserciones sin validar y dependencias que dupliquen capacidades de Astro o del navegador.
- Ejecuta `npm run format` sobre cambios propios, revisa el diff y ejecuta `npm run verify`. La verificación incluye arquitectura, diagnóstico de Astro, compilación y prueba del HTML generado. Amplía las pruebas cuando cambie el comportamiento.
- Comprueba la vista previa en móvil y escritorio. Revisa el orden de tabulación, foco visible, contraste, título único, jerarquía de encabezados, enlaces y estados de error. Respeta las preferencias de movimiento reducido al añadir animación.
- Si cambian las convenciones, actualiza estas reglas y las pruebas correspondientes en el mismo cambio.
