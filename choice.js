
/**
 * Convierte el texto en una lista de opciones.
 *
 * @param {string} value - Texto introducido.
 * @returns {string[]} Lista de opciones sin líneas vacías.
 */
export function parseChoices(value) {
  return value
      .split(/\r?\n/)
      .map((choice) => choice.trim())
      .filter(Boolean);
}

/**
 * Selecciona una opción al azar.
 *
 * @param {string[]} choices - Lista de opciones.
 * @param {Function} random - Función aleatoria.
 * @returns {string} Opción seleccionada.
 * @throws {RangeError} Si hay menos de dos opciones.
 */
export function chooseRandomChoice(choices, random = Math.random) {
  if (choices.length < 2) {
    throw new RangeError("Se necesitan al menos dos opciones.");
  }

  return choices[Math.floor(random() * choices.length)];
}
