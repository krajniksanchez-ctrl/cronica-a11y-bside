# Correcciones aplicadas y comprobación del resultado

Joana Sánchez Díez. 1EPPD_Bloque_2. Revisión: 02/12/2026.

## Alcance de los cambios

Correcciones de CP1, CP5 y CP6 sobre la auditoría inicial. No se ha intentado corregir toda la web. Las ramas y commits se separan por checkpoint y se integran en `tarea-final-auditoria`.

### CP1: contraste

`.edition` cambia #aaaaaa a #767676. Sobre blanco: **2,32:1 antes; 4,54:1 después**, calculado mediante luminancia relativa sRGB. Playwright confirma rgb(118,118,118) como color computado. Se beneficia la lectura con baja visión. No se da por corregido el resto de los avisos de contraste.

[WCAG 1.4.3 - Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### CP5: foco y búsqueda

Se sustituye `*:focus { outline: none; }` por un contorno de 3 px #005fcc para `:focus-visible`. Tab/Mayús+Tab muestran ese contorno en la lupa. La lupa tiene nombre Abrir/Cerrar búsqueda y estado aria-expanded; Enter abre y cierra el campo, ahora etiquetado. No se ha implementado el motor de búsqueda ni la acción IR. Los controles del podcast y la newsletter siguen pendientes.

[WCAG 2.4.7 - Foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
[WCAG 4.1.2 - Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

### CP6: formulario

Se añaden etiquetas visibles asociadas, ids únicos, ayudas de formato y autocomplete. Los radios usan label, fieldset y legend. Motivo pasa a select nativo; Enviar prueba y Borrar a botones; aceptación a checkbox y adjunto a input file. Se mantiene el envío habilitado para comunicar errores. El reset limpia también radios, aceptación, archivo y errores.

La validación conserva datos, muestra resumen enlazado y errores locales asociados con aria-describedby/aria-invalid. El foco pasa al resumen y cada enlace enfoca su campo. No se usa rojo como única explicación. Se retira el temporizador que borraba los datos y el CAPTCHA inerte. No hay backend: la confirmación indica que la prueba se ha validado y que no se han enviado mensajes ni archivos. La aceptación se explica como uso de datos de prueba, sin fingir una política de privacidad operativa.

[WCAG 1.3.1 - Información y relaciones](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
[WCAG 3.3.2 - Etiquetas o instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)
[WCAG 3.3.1 - Identificación de errores](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
[WCAG 3.3.3 - Sugerencias ante errores](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)
[WCAG 2.1.1 - Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
[WCAG 2.2.1 - Tiempo ajustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

## Verificación realizada

- `npm run build`: correcto (45 módulos, sin modificar dependencias del proyecto).
- 12 comprobaciones de Playwright en Chromium 158.0.8127.0, 1280 x 1000: todas correctas.
- Resultado detallado: [resultados.json](resultados.json).
- Teclado automatizado: Tab/Mayús+Tab, Enter, flecha abajo y Espacio.
- Se comprobó asociación de etiquetas, persistencia al escribir, selección de Motivo y radio, errores/resumen/foco, reset completo, archivo mayor de 5 MB y confirmación sin POST.
- Conservación del nombre tras 121 segundos: reloj virtual, no espera manual de Joana.
- Antes y después se ejecutaron en el mismo navegador, con fuentes y fotos externas bloqueadas para reproducir el entorno. Se cerró el aviso de cookies con Rechazar. Las capturas del asistente se distinguen de las capturas originales de Joana.

## Capturas de antes y después

### Contraste de cabecera

**Antes**

![Contraste de cabecera antes](evidencias/correccion-antes-contraste.jpg)

**Después**

![Contraste de cabecera despues](evidencias/correccion-despues-contraste.jpg)

### Foco visible de la lupa

**Antes**

![Foco visible de la lupa antes](evidencias/correccion-antes-foco.jpg)

**Después**

![Foco visible de la lupa despues](evidencias/correccion-despues-foco.jpg)

### Etiquetas del formulario

**Antes**

![Etiquetas del formulario antes](evidencias/correccion-antes-formulario.jpg)

**Después**

![Etiquetas del formulario despues](evidencias/correccion-despues-formulario.jpg)

### Errores por campo y resumen

**Antes**

![Errores por campo y resumen antes](evidencias/correccion-antes-errores.jpg)

**Después**

![Errores por campo y resumen despues](evidencias/correccion-despues-errores.jpg)

## Qué queda pendiente

NVDA/VoiceOver, repetición manual por Joana, zoom real y una auditoría completa de axe sobre esta versión. Persisten, entre otras, las barreras de modal, podcast, encabezados, landmarks, imágenes y reflujo. Restaurar el foco no vuelve operables los div que siguen actuando como botones fuera del formulario. No se declara conformidad global WCAG.

## Prueba manual para Joana o Alena

Abrir esta rama en local (`npm install`, `npm run dev`). La URL docente original no muestra los cambios. En Contacto, tabular hasta Motivo, elegir con flechas, enviar vacío y recorrer el resumen. Escribir Nombre y comprobar que la etiqueta sigue visible; esperar más de dos minutos y comprobar que no se borra. Completar con datos ficticios, validar la demo y confirmar que no se anuncia un envío real.

## Reflexión actualizada

La IA me ayudó a localizar las causas de las barreras y proponer soluciones.
Mis pruebas en la web original sirvieron como punto de partida.
Corregimos con Elements la identificación equivocada del botón del podcast.
Aplicamos cambios parciales de contraste, foco, búsqueda y formulario.
El asistente comprobó la compilación y doce casos en Chromium.
No confundo esas pruebas con una revisión manual usando lector de pantalla.
Quedan barreras pendientes y no afirmo conformidad global de la web.
Desde el diseño definiría etiquetas, errores y foco antes de desarrollar.

## Commits de implementación

- [CP1: contraste](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/commit/2ca116d942bc82c9cfa4f27367aa9104fec7475f)
- [CP5: foco y búsqueda](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/commit/9474d296141882a1f761dc77d4624d149ecb3670)
- [CP6: formulario](https://github.com/krajniksanchez-ctrl/cronica-a11y-bside/commit/ffc62a158bd832cdaa7934aae53de8b1cde5c74b)
