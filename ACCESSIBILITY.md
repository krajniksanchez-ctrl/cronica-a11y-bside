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
| Implementación | Correcciones parciales aplicadas en CP1, CP5 y CP6; ver verificación |

**Informe con diagnóstico inicial y actualización:** [docs/INFORME_FINAL.md](docs/INFORME_FINAL.md).

**Comprobaciones realizadas y pendientes:** [CHECKLIST.md](CHECKLIST.md).

## Compromiso y alcance

El objetivo es poder leer noticias y contactar con la redacción con distintas capacidades y formas de interacción. Esta auditoría registra barreras y propuestas de mejora; no es una declaración de conformidad WCAG. Las pruebas se limitan a los estados documentados y no incluyen lector de pantalla ni una versión corregida.

## Registro por checkpoint

Estado actualizado tras las correcciones: **Corregida en el alcance indicado**, **Parcial** o **Pendiente**. Corregida significa que se aplicó y verificó la solución descrita en [VERIFICACION.md](docs/VERIFICACION.md); no declara conformidad global. La revisión de Joana con lector de pantalla sigue pendiente.

### Checkpoint 1

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C1.1 · AMÉRICA tiene contraste insuficiente | Alta | Corregida en alcance documentado |
| C1.2 · Errores y requisitos dependen del color | Alta | Corregida en alcance documentado |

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
| C5.1 · Tres botones sin nombre accesible | Alta | Parcial |
| C5.2 · Enlaces de pie sin propósito real | Alta | Pendiente |
| C5.3 · Acciones sin teclado y foco invisible | Crítica | Parcial |
| C5.4 · Newsletter sin gestión modal | Alta | Pendiente |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

### Checkpoint 6

| Hallazgo | Gravedad propuesta | Estado |
|---|---|---|
| C6.1 · Etiquetas ausentes o no asociadas | Alta | Corregida en alcance documentado |
| C6.2 · Motivo y acciones son controles simulados | Crítica | Corregida en alcance documentado |
| C6.3 · Errores genéricos y requisitos ocultos | Alta | Corregida en alcance documentado |
| C6.4 · Borrado de datos a los dos minutos | Crítica | Corregida en alcance documentado |
| C6.5 · CAPTCHA visual de demostración | Alta | Corregida en alcance documentado |

Detalle de ubicación, criterio WCAG, evidencia y propuesta: [informe completo](docs/INFORME_FINAL.md).

## Layout complementario

X1: reflujo a 320 px. Texto fuera del área visible, ancho mínimo fijo y viewport restrictivo. Pendiente de corrección y verificación. Véase el informe.

## IA frente a criterio humano

La IA propuso alternativas y cambios semánticos; Joana contrastó con ratón, teclado y capturas. Se corrigió la confusión inicial entre el play del podcast y Juegos. El sombreado de Motivo no se consideró prueba de manejo por teclado. No se interpretó el paso de 114 a 112 incidencias de axe como mejora de código. Las alternativas del tiempo y del túnel se validaron visualmente; otras requieren revisión contextual.

## Limitaciones conocidas

Persisten los hallazgos marcados como pendientes y las partes no corregidas de los parciales. La newsletter, el podcast, los encabezados, los alt y el reflujo siguen pendientes. El motor de búsqueda y el control IR siguen sin implementarse. No se ha comprobado con NVDA/VoiceOver, usuarios con discapacidad ni zoom real al 200 %. La solución aplicada se verificó con 12 comprobaciones de Playwright/Chromium y capturas. Se validó el éxito de la demostración, sin envío real ni backend. El temporizador se eliminó; se comprobó la conservación de datos tras 121 segundos con reloj virtual de Playwright. El podcast sigue sin acciones ni audio asociado. Estas pruebas no se atribuyen a una comprobación manual de Joana.

## Cómo informar de una barrera

Se puede abrir una issue de este repositorio indicando página, tarea, pasos, resultado esperado y observado, navegador y tecnología de apoyo si se usa. No es necesario aportar información personal sobre discapacidad. No hay un plazo de respuesta comprometido para este ejercicio académico.

## Reflexión

La IA me ayudó a organizar las pruebas de la auditoría.
Probé con teclado y ratón el formulario, la newsletter y el podcast.
Contrastamos las capturas de axe y HeadingsMap con el código.
Corregí con Elements la confusión de la IA entre Juegos y podcast.
Un sombreado gris no bastó para confirmar el uso con teclado.
Validé las imágenes sin atribuir a las personas papeles no comprobados.
He aplicado mejoras parciales con ayuda de IA; queda probarlas con lector de pantalla.
Diseñaría etiquetas, errores, foco y alternativas antes del desarrollo.

## Historial

| Fecha | Cambio | Alcance |
|---|---|---|
| 02/12/2026 | Diagnóstico inicial y documentación | Checkpoints 1-6 y reflujo, antes de corregir |
| 02/12/2026 | Implementación parcial y verificación | Contraste, foco, búsqueda y formulario; 12 comprobaciones en Chromium correctas |


## Correcciones realmente aplicadas y verificadas (02/12/2026)

| Cambio | Antes | Después y verificación | Referencia |
|---|---|---|---|
| Contraste de AMÉRICA/ENGLISH | #aaa sobre blanco, 2,32:1 | #767676 sobre blanco, 4,54:1; color computado comprobado en Chromium | WCAG 1.4.3 |
| Foco | outline:none global | outline de 3 px #005fcc; Tab/Mayús+Tab en lupa y foco al email comprobados | WCAG 2.4.7 |
| Lupa | Sin nombre | Abrir/Cerrar búsqueda y aria-expanded; Enter abre/cierra; campo con etiqueta | WCAG 4.1.2 |
| Campos de Contacto | Placeholders; ids duplicados y etiquetas sin asociación | Etiquetas persistentes, ids únicos, autocomplete, radios con fieldset/legend | WCAG 1.3.1, 1.3.5 y 3.3.2 |
| Motivo y acciones | div con clic | select, botones, checkbox y archivo nativos; teclado y reset comprobados | WCAG 2.1.1 y 4.1.2 |
| Errores | Aviso genérico y rojo | Resumen con enlaces, mensajes locales, aria-invalid/describedby, foco y datos conservados | WCAG 1.4.1, 3.3.1 y 3.3.3 |
| Temporizador | Borraba los datos cada 120 s | Eliminado; 121 s virtuales sin pérdida del nombre | WCAG 2.2.1 |
| CAPTCHA | Imagen sin alternativa y código sin validar | Retirado de la demo; no se afirma que exista protección anti-bots | WCAG 1.1.1 en el componente retirado |
| Confirmación | Solo ✓ | Explica validación de prueba, sin mensaje/archivo enviado; foco comprobado | Claridad y gestión del foco |

Capturas antes/después, resultados, pasos de repetición y límites: [VERIFICACION.md](docs/VERIFICACION.md).

Los commits se separan por checkpoint y se integran en la rama de entrega. El escaneo original 112/114 corresponde a la versión previa; no se ha repetido un escaneo completo de axe sobre esta versión.
