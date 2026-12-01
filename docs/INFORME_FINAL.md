# Actualización tras aplicar correcciones - 02/12/2026

Se han aplicado y verificado cambios parciales de CP1 (contraste), CP5 (foco y búsqueda) y CP6 (formulario). El registro vigente de estados es [ACCESSIBILITY.md](../ACCESSIBILITY.md).

**Leer primero:** [correcciones, capturas antes/después y pruebas](VERIFICACION.md).

La auditoría que sigue documenta **el diagnóstico inicial, anterior a estas correcciones**. Sus estados pendientes y sus frases sobre ausencia de implementación describen esa versión inicial, no la versión actual de esta rama. El PDF actualizado añade el registro de correcciones antes del diagnóstico original.

---

# La auditoría final

La Crónica Diaria

Joana Sánchez Díez

1EPPD_Bloque_2
Diseño sin barreras: accesibilidad e inclusión en la era de la IA

Tarea Final · Auditoría de checkpoints 1-6
Pruebas manuales: 1 y 2 de diciembre de 2026
Revisión del código e informe: 2 de diciembre de 2026

## Qué se entrega

Auditoría del proyecto docente con evidencias, causas contrastadas en el código, soluciones propuestas y reflexión sobre el uso de IA. Se añade la prueba de reflujo como comprobación complementaria.

No se han aplicado correcciones al producto. Todos los hallazgos pendientes y los ejemplos de código de este informe son propuestas, no resultados de una versión corregida. No se declara conformidad global con WCAG.

[Web auditada: proyecto docente de Alena Nikolaeva](https://alenanik.github.io/cronica-a11y-bside/)

[Copia del proyecto en la cuenta familiar](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside)

Estado académico del documento: LISTO PARA REVISAR. No enviado al campus ni a la profesora.

# 01 · Alcance y método

Se revisaron la portada (#/), Contacto (#/contacto) y el artículo «Remontada histórica en el último minuto del derbi» (#/articulo/liga-futbol). No se han auditado exhaustivamente todas las rutas ni todos los estados del sitio.

## Pruebas realizadas por Joana

Chrome en Windows; teclado con Tab, Mayús+Tab, Espacio, flechas y Enter; ratón; axe DevTools y HeadingsMap. Pruebas de envío vacío, desaparición de placeholders, modal de newsletter, desplegable Motivo, controles del podcast y navegación a una noticia. Emulación de ancho de 484 y 320 píxeles CSS. Las capturas originales proceden de estas pruebas.

## Análisis realizado con IA

Lectura de los componentes React y CSS; contraste entre lo observado y lo programado; preparación de alternativas textuales, propuestas de HTML y criterios de aceptación. La copia local se comparó mediante hashes Git con los 64 archivos del repositorio remoto: no hubo diferencias. Referencia: commit b673c0520afb674927cc6927ddbfacc25509146d.

## Límites de la evaluación

No se usó NVDA ni otro lector de pantalla; no se hicieron pruebas con personas con discapacidad, zoom real al 200 %, envío válido ni pruebas de una solución aplicada. El análisis del código no sustituye esas pruebas. No se ha ejecutado una nueva auditoría automatizada desde el asistente: los resultados de axe son los aportados por Joana.

Primer escaneo: 114 incidencias (97 de contraste y 3 botones sin nombre visibles en captura). Segundo: 112 incidencias, 9 imágenes sin alternativa y 3 botones sin nombre. Son ejecuciones en estados distintos, no una reducción atribuible a correcciones. El segundo panel indicaba WCAG 2.1 AA; la revisión razonada usa WCAG 2.2 A/AA como referencia del proyecto.

E01 · Segundo escaneo de portada: 112 incidencias automáticas; no equivale a 112 criterios incumplidos.

![Captura de la prueba 1: image(20261201-230432).webp](evidencias/evidencia-01.jpg)

# 02 · Comprobación de la entrega

## Resultados por checkpoint

CP1 · Color y contraste: se confirma contraste insuficiente en AMÉRICA (C1.1) y dependencia del color en errores (C1.2). El bloque Juegos requiere también ajuste visual; no se inventa una ratio para su fondo variable.

CP2 · Encabezados y landmarks: estructura incoherente en portada y artículo (C2.1); ausencia de landmarks principales y salto al contenido (C2.2); idioma y título inadecuados (C2.3).

CP3 · Contenido: lenguaje complejo, instrucciones sensoriales y truncamiento (C3.1-C3.3). La repetición de «Leer más» se revisa junto a la semántica y el contexto, sin atribuir automáticamente un fallo solo por repetir esas palabras.

CP4 · Imágenes y gráficos: faltan alternativas y otras son genéricas o inexactas; anuncio con texto incrustado; gráfico sin equivalente completo (C4.1-C4.4).

CP5 · Botones y enlaces: nombres ausentes, elementos de acción no operables con teclado, foco oculto y modal mal gestionado (C5.1-C5.4). No se encontraron atributos disabled o aria-disabled en src: este punto concreto no presenta incidencias en el código revisado. Un control inerte no es lo mismo que uno deshabilitado.

CP6 · Formularios: etiquetas ausentes o mal asociadas; placeholders como única referencia; errores genéricos sin explicación por campo (C6.1-C6.3). Se documentan además temporizador y CAPTCHA de demostración (C6.4-C6.5).

## Prioridades propuestas

Primero: permitir completar y corregir el formulario con teclado, conservar los datos y gestionar el modal. Después: restaurar el foco visible, semántica y nombres. En paralelo: contraste, etiquetas, encabezados, alternativas textuales y reflujo. La prioridad describe el impacto en tareas, no copia sin más la severidad automática de axe.

## Estado

Todos los hallazgos están PENDIENTES de implementación. El registro está LISTO PARA REVISAR. Para cerrar una corrección deberá repetirse su prueba de aceptación; este documento no presenta capturas de un «después» inexistente.

# 03 · CP1: color y contraste

## C1.1 · AMÉRICA tiene contraste insuficiente

Confirmado por axe, captura y CSS. Texto #aaaaaa sobre #ffffff: 2,32:1, inferior a 4,5:1 para el texto normal de 10 px. Afecta a personas con baja visión o sensibilidad al contraste. Prioridad alta. Propuesta: #767676 sobre blanco, 4,54:1, calculado con luminancia relativa sRGB. Solo se ha calculado esta combinación; no se ha aplicado ni vuelto a medir en el navegador.

```jsx
.edition { color: #767676; } /* propuesta */
```

[WCAG 1.4.3 · Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

[Código: src/styles.css:28](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/styles.css#L28)

E02 · AMÉRICA en contexto y detalle de axe: 2,32:1. El resto de los avisos de contraste no se da por resuelto con esta propuesta.

![Captura de la prueba 2: image(8).webp](evidencias/evidencia-02.jpg)

## C1.2 · Errores y requisitos dependen del color

El formulario indica «Los campos en rojo son obligatorios». Tras enviar vacío, varios bordes se vuelven rojos, sin explicación local. El color no identifica de forma suficiente qué dato falta. Prioridad alta. Propuesta: etiquetas con «obligatorio», mensajes textuales por campo y resumen con enlaces. Véase E09 en CP6.

[WCAG 1.4.1 · Uso del color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

[WCAG 3.3.1 · Identificación de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)

Juegos: Joana no distinguía el texto blanco ni los controles sobre la ilustración (E06). Se propone texto oscuro sobre un panel claro uniforme y controles visibles. La ratio concreta del bloque queda pendiente de medir, antes y después de una corrección.

# 04 · CP2: estructura e idioma

## C2.1 · Los encabezados no reflejan las secciones

HeadingsMap muestra H3/H5, después H1 «Lo último», H4 y H2/H6 en portada. En el artículo el titular es un div y no aparece como encabezado. Article.jsx usa H4 «Qué dice el texto» y H2 «Reacciones»; el subtítulo es H2 cuando existe resumen. Afecta a navegación por encabezados. Prioridad alta.

E03 · HeadingsMap de portada. Los números representan niveles semánticos, no tamaños visuales.

![Captura de la prueba 3: image(20261201-232803).webp](evidencias/evidencia-03.jpg)

Propuesta de portada: H1 «La Crónica Diaria: portada»; H2 para la noticia principal y para «Más noticias», «Lo último», «Fotografía», «Opinión», «Lo más leído», «Juegos» y «El podcast de la mañana»; H3 para noticias dentro de las secciones. Artículo: H1 con su titular, resumen en párrafo y H2 para sus secciones. Contacto: H1 «Contacta con la redacción». Mantener el aspecto mediante CSS.

[WCAG 1.3.1 · Información y relaciones](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)

[Código: src/pages/Article.jsx:11](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Article.jsx#L11)

## C2.2 · Landmarks y salto al contenido ausentes

App, NavBar y Footer usan div en lugar de main, nav y footer; no hay enlace de salto. Propuesta: header, nav con nombre, main id="contenido", footer y enlace visible al recibir foco. Verificación pendiente: listado de landmarks y salto con teclado. Referencias: 1.3.1 y 2.4.1.

[Código: src/App.jsx:43](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/App.jsx#L43)

## C2.3 · Idioma y título de página

index.html declara lang="en" y title «Home» para una web en español; no se actualiza el título según la ruta. Propuesta: lang="es" y títulos propios para portada, artículo y Contacto. Verificar idioma y pestaña al navegar. Referencias: 3.1.1 y 2.4.2.

[Código: index.html:2](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/index.html#L2)

# 05 · CP3: contenido comprensible

## C3.1 · Lenguaje complejo y contenido reutilizado

En articles.js el cuerpo empieza «En el marco de la consecución de los objetivos de descarbonización...». Es largo y contiene expresiones poco directas. Además Article.jsx reutiliza el mismo cuerpo climático para todas las noticias, también para fútbol. Esto último es un problema de coherencia del contenido; no se etiqueta como un incumplimiento WCAG aislado. Prioridad media.

Borrador de lenguaje claro: «Los países han firmado un acuerdo para reducir las emisiones. Para aplicarlo, cada país tendrá que aprobar nuevas normas. Según las fuentes consultadas, esto podría retrasar su puesta en marcha». Se conserva la dependencia normativa y la atribución; requiere revisión editorial. El lenguaje claro es aquí una recomendación del checkpoint, no una afirmación de fallo AA por complejidad aislada.

[Código: src/data/articles.js:98](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/data/articles.js#L98)

## C3.2 · Instrucciones basadas en posición y color

La portada dice «Ver el gráfico de la derecha...»; Juegos pide «Pulsa el botón verde...»; el artículo usa «mapa de abajo a la izquierda» y zonas rojas/verdes. La referencia al gráfico incluye también su tema, por lo que no se declara fallo automático por decir «derecha». La instrucción de Juegos depende de un color, y la del mapa necesita nombres o datos que no dependan de esos colores. Prioridad media.

Propuesta: «Consulta el gráfico Evolución de las emisiones» con enlace a su figura; «Selecciona Jugar» con control identificado; describir las zonas del mapa por su nombre y datos. No inventar ubicaciones ni resultados: completar esos datos con la fuente del mapa. El título propuesto del gráfico todavía no existe.

[WCAG 1.3.3 · Características sensoriales](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html)

## C3.3 · Truncamiento y enlaces repetidos

Los titulares/resúmenes laterales usan line-clamp y «Lo más leído» usa puntos suspensivos. «Leer más» abre la noticia de fútbol correcta con ratón (E04), pero es un a sin href. Propuesta: permitir acceder al texto completo y usar enlaces nativos con títulos descriptivos. No se afirma que cada truncamiento incumpla por sí mismo; se debe conservar acceso a la información y operabilidad.

```jsx
<a href="#/articulo/liga-futbol">
  Leer más sobre la remontada del derbi
</a>
```

[Código: src/pages/Home.jsx:59](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Home.jsx#L59)

[WCAG 2.4.4 · Propósito de los enlaces en contexto](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)

[WCAG 2.1.1 · Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

# 06 · CP4: alternativas de imágenes

## C4.1 · Imágenes sin alt

axe muestra 9 casos en el estado de portada capturado: tiempo, foto principal, Juegos, podcast, anuncio y cuatro iconos del pie. La ausencia se confirma en componentes. La cifra no cuenta todos los problemas de imágenes de otras rutas o estados. Prioridad alta.

E05 · Foto principal sin alt: el fragmento de axe muestra solo src.

![Captura de la prueba 4: image(20261201-230642).webp](evidencias/evidencia-04.jpg)

Propuestas contextuales: tiempo, alt="Parcialmente nublado", validado visualmente por Joana; foto principal, alt="Siluetas de personas en un túnel oscuro, frente a una salida iluminada", propuesta aceptada por Joana. No se identifica a las personas como participantes de la cumbre.

Juegos y micrófono: alt="" si son decorativos y su función/contenido ya están expresados en texto y controles. Los iconos del pie requieren un nombre del destino real en el enlace; entonces la imagen puede llevar alt="". No asignar «Instagram» o «Contacto» solo por el dibujo mientras los destinos sean example.com.

[WCAG 1.1.1 · Contenido no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

[Código: src/pages/Home.jsx:31](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Home.jsx#L31)

## C4.2 · Un alt presente también puede ser incorrecto

El código usa alt="imagen", alt="foto", nombres derivados de archivo y una descripción fotográfica idéntica para retratos que son ilustraciones. No los detecta necesariamente la regla de alt ausente. Propuesta: descripción específica de lo que aporta cada imagen, o alt vacío cuando el nombre y contexto ya basten. Validación visual pendiente por cada imagen no examinada.

Las fotos de Picsum pueden sustituirse por SVG locales cuando fallan. Un alt del túnel sería incorrecto si aparece otra ilustración: se propone usar una imagen estable o gestionar ambas variantes con sus alternativas. No cambiar el alt por el titular sin mirar la imagen.

[Código: src/imageFallback.js:13](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/imageFallback.js#L13)

# 07 · CP4: anuncio y gráfico

## C4.3 · Texto del anuncio dentro de una imagen

anuncio.svg se inserta como img sin alt. La captura incluye «Hoteles Brisa», «Escapadas junto al mar desde 49 €» y «Reserva ya». El clic de Joana no produce navegación; Home.jsx confirma que no hay enlace alrededor. Prioridad alta para el acceso a su información.

E06 · Anuncio sin alternativa; encima, Juegos con texto blanco difícil de distinguir.

![Captura de la prueba 5: image(20261201-231146).webp](evidencias/evidencia-05.jpg)

Solución preferente: trasladar oferta y llamada a la acción a HTML, usar la ilustración como decoración y crear un enlace solo cuando exista un destino real. Alternativa provisional: alt="Hoteles Brisa. Escapadas junto al mar desde 49 €. Reserva ya"; esto por sí solo no resuelve el texto incrustado ni crea una función de reserva.

[WCAG 1.1.1 · Contenido no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

[WCAG 1.4.5 · Imágenes de texto](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html)

[Código: src/pages/Home.jsx:124](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Home.jsx#L124)

## C4.4 · El gráfico carece de equivalente completo

EmissionsChart.jsx dibuja barras con años, leyenda por color y sin nombre accesible ni tabla de valores. Los números del gráfico existen en el código, no como alternativa textual para quien no puede interpretarlo visualmente. Prioridad alta.

Propuesta: figure con figcaption «Evolución de las emisiones», resumen de tendencia y tabla visible: 2015: 36; 2017: 37; 2019: 38; 2020: 34; 2022: 37,5; 2024: 38,4; 2026: 37,9 (previsión). El código no identifica unidad ni ámbito: solicitar estos datos y no inventarlos. Marcar la previsión también con texto. Si la tabla contiene toda la información, el dibujo redundante puede ocultarse a tecnologías de apoyo.

[WCAG 1.1.1 · Contenido no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

[WCAG 1.4.1 · Uso del color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

[Código: src/components/EmissionsChart.jsx:1](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/components/EmissionsChart.jsx#L1)

# 08 · CP5: nombres y funciones

## C5.1 · Tres botones sin nombre accesible

axe identifica la lupa (.icon-btn:nth-child(2)), reproducir (.pc-btn:nth-child(1)) y altavoz (.pc-btn.small). Los dos últimos están dentro de podcast-controls: quedó confirmado en Elements y se corrigió la identificación inicial con Juegos. Prioridad alta para quienes usan lector de pantalla.

E07 · Elements sitúa los controles dentro del podcast; no pertenecen al bloque Juegos.

![Captura de la prueba 6: image(20261201-232459).webp](evidencias/evidencia-06.jpg)

La lupa sí abre el campo Buscar y «IR». Propuesta de nombre: «Abrir búsqueda» cuando está cerrado y «Cerrar búsqueda» cuando está abierto; exponer también aria-expanded. El campo necesita etiqueta persistente y la acción de buscar debe ser real.

Podcast: Joana no oyó audio ni vio avanzar el contador. Home.jsx confirma botones sin onClick, tiempo fijo 00:00 / 24:13 y ausencia de audio en ese bloque. Es una maqueta inerte: añadir solo aria-label no la vuelve funcional. Propuesta: implementar un audio real con controles nativos y transcripción, o retirar los controles de demostración. Nombrar Reproducir/Pausar o Silenciar/Activar sonido únicamente cuando esas acciones existan.

[WCAG 4.1.2 · Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

[Código: src/pages/Home.jsx:112](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Home.jsx#L112)

## C5.2 · Enlaces de pie sin propósito real

s1-s4 son imágenes sin alt dentro de enlaces sin otro nombre y todos apuntan a example.com. Los destinos son de demostración. Propuesta: enlaces a destinos confirmados, con texto visible o nombre accesible descriptivo; retirar los no disponibles en vez de simularlos. Los href="#" del resto del pie también requieren revisión de destino.

[Código: src/components/Footer.jsx:25](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/components/Footer.jsx#L25)

[WCAG 2.4.4 · Propósito de los enlaces en contexto](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)

# 09 · CP5: teclado, foco y modal

## C5.3 · Acciones sin teclado y foco invisible

styles.css contiene *:focus { outline: none; } sin alternativa de foco. Joana no distingue qué control está seleccionado al salir de Código. Contacto y cierre de modal usan div/span con onClick; «Leer más» usa a sin href. Los tabindex positivos 1 y 3 de TopBar alteran el orden natural. Prioridad alta; crítica cuando impide enviar el formulario.

```jsx
/* Sustituir la supresión global de outline. */
:focus-visible {
  outline: 3px solid #005fcc;
  outline-offset: 3px;
}
/* Verificar contraste y que el foco no quede tapado. */
```

Propuesta: botones nativos para acciones y enlaces con href para navegación; eliminar tabindex positivos; recorrer el DOM en orden coherente. En Contacto: Nombre, Apellidos, Email, Teléfono, Documento, Motivo, grupo de preferencias, Fecha, Mensaje y controles reales del final. Los radios nativos forman una parada de Tab y se recorren con flechas; que Tab no se detenga en cada opción no es un fallo por sí mismo.

[WCAG 2.1.1 · Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

[WCAG 2.4.3 · Orden del foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)

[WCAG 2.4.7 · Foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

[Código: src/styles.css:2](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/styles.css#L2)

## C5.4 · Newsletter sin gestión modal

Esc no cerró la ventana; Tab recorrió el contenido de detrás. NewsletterPopup.jsx confirma cierre con div, sin diálogo semántico, foco inicial, contención ni restauración de foco. El cierre con ratón sí funcionó. Prioridad alta. No se denomina «trampa de teclado»: en la prueba el foco escapaba del modal.

Propuesta: dialog modal nativo con título y botón «Cerrar newsletter»; establecer foco inicial, permitir Escape, impedir interacción con el fondo y devolver el foco al cerrar. Preferir apertura solicitada por la persona frente al disparo a los seis segundos. Aceptación pendiente: abrir, recorrer solo los controles del diálogo, cerrar y recuperar foco.

[Código: src/components/NewsletterPopup.jsx:17](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/components/NewsletterPopup.jsx#L17)

[WCAG 2.1.1 · Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

[WCAG 2.4.3 · Orden del foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)

[WCAG 4.1.2 · Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

E11 · Newsletter abierta mientras el contenido de fondo se desplaza con Tab.

![Captura de la prueba 7: image(2).webp](evidencias/evidencia-07.jpg)

# 10 · CP6: etiquetas y controles

## C6.1 · Etiquetas ausentes o no asociadas

Nombre, Apellidos, Email, Fecha, Mensaje y Código dependen del placeholder. Joana comprobó que Nombre y Código desaparecen al escribir «Prueba». Teléfono tiene label sin htmlFor; Documento apunta a dni pero su input repite id="telefono". Los radios tienen texto en span, sin label, fieldset ni legend. Prioridad alta.

E08 · Al escribir Prueba desaparece Código; no queda etiqueta visible.

![Captura de la prueba 8: image(20261201-230110).webp](evidencias/evidencia-08.jpg)

Propuesta: etiqueta visible y asociada con id único para cada campo; fieldset/legend para preferencias y label para cada radio. Email con type="email"; autocomplete="given-name", "family-name", "email" y "tel" según corresponda. No usar autocomplete="off" para estos datos personales sin motivo justificado.

[WCAG 1.3.1 · Información y relaciones](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)

[WCAG 1.3.5 · Identificación del propósito de la entrada](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

[WCAG 3.3.2 · Etiquetas o instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)

[Código: src/pages/Contact.jsx:66](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Contact.jsx#L66)

## C6.2 · Motivo y acciones son controles simulados

Motivo y sus opciones son div con onClick, sin foco ni eventos de teclado. Joana pudo elegir con ratón; Enter no confirmó la opción. El sombreado gris no probaba foco: el código solo define interacción de clic. Enviar/Borrar son div, la casilla de privacidad es un div clicable y el adjunto no es un input de archivo. Prioridad crítica para completar la tarea con teclado.

Propuesta: form con onSubmit, select nativo, checkbox real, input type="file", button type="submit" y button type="reset". Mantener la posibilidad de enviar para explicar errores en lugar de bloquear silenciosamente. El control de adjuntos debe informar de tipos y tamaño admitidos.

[WCAG 2.1.1 · Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

[WCAG 4.1.2 · Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

[Código: src/pages/Contact.jsx:79](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Contact.jsx#L79)

# 11 · CP6: errores y ayuda

## C6.3 · Errores genéricos y requisitos ocultos

Al pulsar Enviar vacío aparece «Error en el formulario» y bordes rojos. El código guarda booleanos, sin textos por campo ni aria-invalid/aria-describedby. Exige nombre, email, motivo, DNI con 8 cifras y letra mayúscula, mensaje mínimo de 50 caracteres y aceptación; esos requisitos no están explicados antes de rellenar. Prioridad alta.

E09 · Envío vacío: aviso general y bordes rojos, sin explicaciones locales. Captura aportada por Joana.

![Captura de la prueba 9: FireShot Capture 002 - Home - [alenanik.github.io].webp](evidencias/evidencia-09.jpg)

Propuesta: identificar todos los obligatorios con texto; explicar formatos y longitud mínima antes del envío; resumen «Revisa estos campos» con enlaces y errores locales («Introduce tu nombre», «Escribe un email con formato nombre@dominio», «Escribe un mensaje de al menos 50 caracteres»). Asociar ayuda y errores al campo y mover el foco al resumen tras una validación fallida. Conservar valores introducidos.

El éxito actual solo muestra ✓. Propuesta: mensaje textual «Tu mensaje se ha enviado» únicamente cuando exista envío confirmado; mientras sea una simulación, informar «Prueba completada: no se ha enviado ningún mensaje». No se realizó envío válido.

[WCAG 3.3.1 · Identificación de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)

[WCAG 3.3.2 · Etiquetas o instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)

[WCAG 3.3.3 · Sugerencias ante errores](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)

[Código: src/pages/Contact.jsx:31](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Contact.jsx#L31)

# 12 · CP6 y prueba complementaria

## C6.4 · Borrado de datos a los dos minutos

El contador visible muestra segundos de sesión. La lectura de Contact.jsx confirma setInterval: al agotarse 120 segundos hace setForm(empty), borra los errores y reinicia el contador sin posibilidad de ampliar. No se atribuye a Joana una prueba cronometrada que no realizó. Afecta a quien necesita más tiempo. Prioridad crítica por pérdida de trabajo.

Propuesta: eliminar el límite del ejercicio y conservar el borrador. Si existiese una razón imprescindible para caducar, ofrecer una solución de tiempo ajustable conforme al criterio, con aviso y ampliación accesibles; no basta un contador tenue.

[WCAG 2.2.1 · Tiempo ajustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

[Código: src/pages/Contact.jsx:18](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Contact.jsx#L18)

## C6.5 · CAPTCHA visual de demostración

Joana solo ve la flecha de renovación, sin alternativa de audio. El código confirma img sin alt, campo sin etiqueta y flecha en div sin evento. Además submit no valida ese Código: no es una protección funcional. No se debe convertir en barrera real copiando solo su aspecto. Prioridad alta si se conserva la verificación.

Propuesta: retirar el CAPTCHA inerte del ejercicio. Si el producto necesita protección, elegir un mecanismo usable por distintas capacidades y validar su necesidad; si se mantiene un CAPTCHA, describir su propósito y proporcionar alternativas sensoriales. No poner la solución del CAPTCHA como alt.

[WCAG 1.1.1 · Contenido no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)

[Código: src/pages/Contact.jsx:109](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/pages/Contact.jsx#L109)

## X1 · Reflujo a 320 px

La captura a 320 px muestra texto ordinario fuera del área visible. El CSS impone min-width:1200px y .app width:1200px; el viewport también fija width=1200 y limita zoom. Prioridad alta. Propuesta: width=device-width, permitir ampliación, ancho fluido y columnas que se apilen. Verificar a 320 px sin desplazamiento horizontal para texto normal y con zoom real; gráficos/tablas pueden necesitar tratamiento específico. Esta prueba amplía CP1-6, no añade un requisito nuevo de entrega.

[WCAG 1.4.10 · Reflujo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

[Código: src/styles.css:9](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/blob/b673c0520afb674927cc6927ddbfacc25509146d/src/styles.css#L9)

# 13 · Evidencia complementaria y aceptación

E10 · Vista de 320 px aportada por Joana: el texto ordinario se recorta horizontalmente.

![Captura de la prueba 10: image(10).webp](evidencias/evidencia-10.jpg)

## Cómo comprobar las propuestas cuando se apliquen

1. Contraste: medir cada combinación relevante en su estado real; AMÉRICA debe alcanzar 4,5:1. No trasladar ese resultado a toda la página.

2. Estructura: HeadingsMap debe reflejar las secciones propuestas; comprobar landmarks, enlace de salto, lang="es" y títulos al cambiar de ruta.

3. Imágenes: comprobar nombre y propósito de cada alternativa, incluida la variante de fallback; disponer de tabla para el gráfico y texto real en el anuncio.

4. Interacción: recorrer con teclado, activar controles, reconocer el foco, comprobar el modal y abrir noticias sin ratón. Revisar nombres con NVDA u otro lector de pantalla, prueba aún no realizada.

5. Formulario: etiquetas persistentes, selección de Motivo con teclado, errores específicos tras envío vacío y datos conservados. Verificar que la demo no afirme haber enviado datos sin hacerlo.

6. Layout: revisar 320 px y zoom al 200 % sobre la versión corregida; repetir axe en el mismo estado y viewport que la referencia para comparar. Registrar hallazgos nuevos y comprobaciones que sigan pendientes.

La transcripción del podcast sería necesaria si se publicara audio pregrabado. Hoy los controles son inertes y no hay audio asociado en el componente; no se presenta la frase «Sin transcripción disponible» como prueba suficiente de un fallo de audio publicado.

# 14 · Ejemplos de solución propuestos

Fragmentos ilustrativos para una futura implementación. No son un reemplazo completo de Contact.jsx ni se han integrado, compilado o probado en el navegador. Las funciones y estados indicados tendrían que conectarse con la lógica real.

## Campo etiquetado y error asociado

```jsx
<label htmlFor="email">Email (obligatorio)</label>
<input id="email" name="email" type="email"
  autoComplete="email" required
  aria-invalid={Boolean(errors.email)}
  aria-describedby={errors.email ? "email-error" : undefined}
  value={form.email} onChange={set("email")} />
{errors.email && (
  <p id="email-error">
    Escribe un email con formato nombre@dominio.
  </p>
)}
```

## Selector nativo y envío

```jsx
<label htmlFor="motivo">Motivo (obligatorio)</label>
<select id="motivo" name="motivo" required
  value={form.motivo} onChange={set("motivo")}>
  <option value="">Selecciona un motivo</option>
  <option value="pista">Enviar una pista</option>
  <option value="correccion">Solicitar una corrección</option>
  <option value="suscripciones">Suscripciones</option>
  <option value="publicidad">Publicidad</option>
  <option value="otro">Otro</option>
</select>
<button type="submit">Enviar</button>
```

Integración: usar un form; en onSubmit prevenir la navegación no deseada y ejecutar la validación real. Cambiar errors de booleanos a mensajes, enlazar el resumen con cada id y revisar todos los grupos y campos, no solo Email. Definir si se usa validación nativa o personalizada y mantener una experiencia coherente.

## Nombre de búsqueda

```jsx
<button type="button"
  aria-label={searchOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
  aria-expanded={searchOpen}
  onClick={() => setSearchOpen(!searchOpen)}>
  <svg aria-hidden="true" focusable="false">...</svg>
</button>
```

# 15 · IA, criterio humano y cierre

## Reflexión personal · 8 líneas

La IA me ayudó a organizar las pruebas de la auditoría.

Probé con teclado y ratón el formulario, la newsletter y el podcast.

Contrastamos las capturas de axe y HeadingsMap con el código.

Corregí con Elements la confusión de la IA entre Juegos y podcast.

Un sombreado gris no bastó para confirmar el uso con teclado.

Validé las imágenes sin atribuir a las personas papeles no comprobados.

No he aplicado mejoras ni probado con un lector de pantalla.

Diseñaría etiquetas, errores, foco y alternativas antes del desarrollo.

Redacción propuesta a partir de las pruebas de Joana y del diálogo; revisar que representa su experiencia antes de entregar.

## Qué aceptamos, corregimos y dejamos pendiente

Aceptamos el alt del túnel y el estado del tiempo tras validación visual. Corregimos la ubicación de los botones .pc-btn y descartamos interpretar la diferencia 114/112 como mejora. Confirmamos en código la falta de teclado de Motivo y Enviar. No dimos por defectuosos los radios solo porque Tab no parase en cada uno. Quedan pendientes los alt de imágenes no revisadas, lector de pantalla y validación de cualquier implementación.

## Revisión frente al enunciado

Incluidos: proyecto real de prácticas, checkpoints 1-6, problemas y ubicaciones, evidencias visuales o de código identificadas, propuestas con criterios WCAG, fragmentos de código propuestos y reflexión de ocho líneas. La implementación era opcional: no se han realizado correcciones de producto; el commit publica la documentación de la auditoría. PDF preparado para revisión y envío por Joana.

## Seguimiento

1EPPD_Bloque_2 · Tarea Final · Fecha del campus: 30/11/2026, 09:00 CET · Estado: Listo para revisar · Próximo paso: revisar la reflexión personal y adjuntar el PDF en el canal acordado con la profesora. No se considera entregado hasta el envío real.

# 16 · Fuentes y trazabilidad

Material del curso: enunciado y capturas de la tarea final, apuntes de las sesiones del 23, 26 y 30 de noviembre, presentaciones 5 y 6 revisadas en el trabajo previo. El informe no añade Storybook, CI ni otras herramientas como requisitos obligatorios.

[Apuntes del curso](https://docs.google.com/document/d/1BXJPYXeEWOTfZ6HpKCgAv5anUpJ9svkNmc3_vHxRXHA/edit)

[Carpeta de materiales del bloque](https://drive.google.com/drive/folders/1NWJQadun9JSkw_AhsiqySei7ujFhv8Od)

[Referencia normativa WCAG 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)

[WCAG 1.3.1 · Información y relaciones](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)

[WCAG 2.4.1 · Evitar bloques](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)

[WCAG 2.4.2 · Titulado de páginas](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)

[WCAG 3.1.1 · Idioma de la página](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)

[WCAG 1.3.3 · Características sensoriales](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html)

[WCAG 1.3.5 · Identificación del propósito de la entrada](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)

[WCAG 2.4.4 · Propósito de los enlaces en contexto](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)

[WCAG 2.1.1 · Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

[WCAG 2.2.1 · Tiempo ajustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

[WCAG 2.4.3 · Orden del foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)

[WCAG 2.4.7 · Foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

[WCAG 3.3.1 · Identificación de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)

[WCAG 3.3.2 · Etiquetas o instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)

[WCAG 3.3.3 · Sugerencias ante errores](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)

[WCAG 4.1.2 · Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

Cada ficha anterior incluye la fuente del código en el commit revisado y enlaces explicativos de W3C. Los criterios son referencias para cada hallazgo, no una declaración de que se haya completado una evaluación WCAG integral.

Trazabilidad visual: E01 escaneo; E02 contraste; E03 encabezados; E05 foto; E06 anuncio/Juegos; E07 controles del podcast; E08 placeholder; E09 errores; E10 reflujo. La captura de la noticia abierta (E04) se incorpora a continuación como comprobación de navegación y titular. Las evidencias completas originales permanecen en la conversación.

E04 · Leer más abre la noticia de fútbol correcta; su titular no figura en HeadingsMap.

![Captura de la prueba 11: image(20261201-233036).webp](evidencias/evidencia-11.jpg)

