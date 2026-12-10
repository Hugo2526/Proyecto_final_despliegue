# Decide por mí

Aplicación web sencilla que elige al azar una opción de una lista. Es un proyecto estático hecho con HTML, CSS y JavaScript. No necesita dependencias de npm.

## Requisitos

- Un navegador web moderno.
- Node.js para ejecutar las pruebas.

## Uso

1. Descarga o clona el repositorio.
2. Desde la carpeta del proyecto, inicia un servidor local:

   ```bash
   python3 -m http.server 8000
   ```

3. Abre `http://localhost:8000` en el navegador.
4. Escribe al menos dos opciones, una por línea, y pulsa **Elegir al azar**.

Para detener el servidor, pulsa `Ctrl+C` en la terminal.

Las líneas vacías se ignoran. Si una opción aparece más de una vez, cuenta como una posibilidad adicional. Las opciones se procesan localmente y no se envían a ningún servicio.

## Archivos

- `index.html`: estructura y contenido de la página.
- `styles.css`: estilos y diseño adaptable.
- `script.js`: interacción con la página.
- `choice.js`: lectura y selección de opciones.
- `test/choice.test.js`: pruebas automatizadas de la lógica.

## Pruebas

No hace falta instalar paquetes. Ejecuta las pruebas con:

```bash
npm test
```

GitHub Actions ejecuta este mismo comando en cada pull request y en los cambios integrados en `main`.

## Comprobaciones manuales

- Con dos o más opciones, el botón muestra una de ellas.
- Las líneas vacías no se consideran opciones.
- Con menos de dos opciones, aparece un mensaje y no se muestra un resultado.
- Las opciones con espacios alrededor se muestran sin esos espacios.
