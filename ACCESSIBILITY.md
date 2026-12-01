# Auditoría de accesibilidad - Joana Sánchez Díez

## Datos del proyecto

| Campo | Valor |
|---|---|
| Proyecto | La Crónica Diaria, proyecto docente de Alena Nikolaeva |
| Bloque | 1EPPD_Bloque_2 - Diseño sin barreras: accesibilidad e inclusión en la era de la IA |
| Autora de la auditoría | Joana Sánchez Díez |
| Fecha de revisión | 02/12/2026 |
| Referencia de código auditado | b673c0520afb674927cc6927ddbfacc25509146d |
| Páginas | Portada, Contacto y artículo liga-futbol |
| Métodos | Pruebas de Joana en Chrome/Windows, teclado, ratón, axe, HeadingsMap y revisión de código con ChatGPT |
| Estado | Listo para revisar; sin envío al campus |
| Implementación | No se han aplicado correcciones al producto |

**Informe completo con capturas, propuestas y reflexión:** [docs/INFORME_FINAL.md](docs/INFORME_FINAL.md).

**Comprobaciones realizadas y pendientes:** [CHECKLIST.md](CHECKLIST.md).

## Compromiso y alcance

El objetivo es poder leer noticias y contactar con la redacción con distintas capacidades y formas de interacción. Esta auditoría registra barreras y propuestas de mejora; no es una declaración de conformidad WCAG. Las pruebas se limitan a los estados documentados y no incluyen lector de pantalla ni una versión corregida.

## Registro por checkpoint

Estado de implementación de todos los hallazgos: **Pendiente**. «Revisado» en la checklist significa que se hizo una comprobación, no que el criterio se cumple.

### Checkpoint 1

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C1.1 · AMÉRICA tiene contraste insuficiente | Alta | Pendiente |
| C1.2 · Errores y requisitos dependen del color | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 2

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C2.1 · Los encabezados no reflejan las secciones | Alta | Pendiente |
| C2.2 · Landmarks y salto al contenido ausentes | Alta | Pendiente |
| C2.3 · Idioma y título de página | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 3

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C3.1 · Lenguaje complejo y contenido reutilizado | Media | Pendiente |
| C3.2 · Instrucciones basadas en posición y color | Media | Pendiente |
| C3.3 · Truncamiento y enlaces repetidos | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 4

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C4.1 · Imágenes sin alt | Alta | Pendiente |
| C4.2 · Un alt presente también puede ser incorrecto | Alta | Pendiente |
| C4.3 · Texto del anuncio dentro de una imagen | Alta | Pendiente |
| C4.4 · El gráfico carece de equivalente completo | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 5

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C5.1 · Tres botones sin nombre accesible | Alta | Pendiente |
| C5.2 · Enlaces de pie sin propósito real | Alta | Pendiente |
| C5.3 · Acciones sin teclado y foco invisible | Crítica | Pendiente |
| C5.4 · Newsletter sin gestión modal | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 6

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C6.1 · Etiquetas ausentes o no asociadas | Alta | Pendiente |
| C6.2 · Motivo y acciones son controles simulados | Crítica | Pendiente |
| C6.3 · Errores genéricos y requisitos ocultos | Alta | Pendiente |
| C6.4 · Borrado de datos a los dos minutos | Crítica | Pendiente |
| C6.5 · CAPTCHA visual de demostración | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

## Layout complementario

X1: reflujo a 320 px. Texto fuera del área visible, ancho mínimo fijo y viewport restrictivo. Pendiente de corrección y verificación. Véase el informe.

## IA frente a criterio humano

La IA propuso alternativas y cambios semánticos; Joana contrastó con ratón, teclado y capturas. Se corrigió la confusión inicial entre el play del podcast y Juegos. El sombreado de Motivo no se consideró prueba de manejo por teclado. No se interpretó el paso de 114 a 112 incidencias de axe como mejora de código. Las alternativas del tiempo y del túnel se validaron visualmente; otras requieren revisión contextual.

## Limitaciones conocidas

Persisten todas las barreras descritas en el informe. No se ha comprobado con NVDA/VoiceOver, usuarios con discapacidad, zoom real al 200 %, envío válido ni una solución aplicada. El temporizador y la ausencia de acciones del podcast se confirmaron en código, sin inventar una prueba cronometrada o audio publicado.

## Cómo informar de una barrera

Se puede abrir una issue de este repositorio indicando página, tarea, pasos, resultado esperado y observado, navegador y tecnología de apoyo si se usa. No es necesario aportar información personal sobre discapacidad. No hay un plazo de respuesta comprometido para este ejercicio académico.

## Reflexión

La IA me ayudó a organizar las pruebas de la auditoría.
Probé con teclado y ratón el formulario, la newsletter y el podcast.
Contrastamos las capturas de axe y HeadingsMap con el código.
Corregí con Elements la confusión de la IA entre Juegos y podcast.
Un sombreado gris no bastó para confirmar el uso con teclado.
Validé las imágenes sin atribuir a las personas papeles no comprobados.
No he aplicado mejoras ni probado con un lector de pantalla.
Diseñaría etiquetas, errores, foco y alternativas antes del desarrollo.

## Historial

| Fecha | Cambio | Alcance |
|---|---|---|
| 02/12/2026 | Documentación de la auditoría y checklist de revisión | Checkpoints 1-6 y prueba complementaria de reflujo; sin cambios en src ni index.html |
