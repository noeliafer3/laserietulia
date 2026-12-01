# La Serietúlia: cambios

Para probarlo, abre la web con Live Server. Si haces doble clic en `index.html`, el fetch del JSON no funciona.

## Requisitos del enunciado
- **Escritorio 1366px:** el CSS base.
- **Móvil 360px:** una media query `max-width: 768px` al final del CSS.
- **JSON → DOM:** `fetch.js` + `render.js`.
- **Validación con REGEX:** `regex.js`, que valida los dos formularios.
- **Modal de invitados:** `<dialog>` + `modal.js`. La biografía está en el JSON (campo `bio`).
- **Import/export:** todos los JS se importan desde `app.js`.

## Arreglos
- Rutas relativas en todas partes (antes algunas empezaban por `/`).
- Imágenes en WebP, mucho más ligeras.
- Series: miniatura pequeña en el `img` y póster grande en el enlace.
- Nueva carpeta `04_series-proyectadas/miniatures/` para las miniaturas.
- Filtro de series funcionando. Girls estaba en `hbo` en vez de `hbomax`.
- Los filtros son `<button>` en vez de `<a href="#">`.
- Ya no hay `id="email"` repetido, ni `tabindex`.
- `<label>` en los checkbox.
- Corregidos los alt de Ajuntament y Time Out, que estaban intercambiados.
- `<footer>` fuera de `<main>`.
- Roboto cargada desde Google Fonts.
- `box-sizing: border-box` para que el padding no haga que las cajas se salgan en móvil.
- Logos del footer con `max-width` y `max-height` para que tengan un tamaño parecido.
