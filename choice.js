export function parseChoices(value) {
  return value
    .split(/\r?\n/)
    .map((choice) => choice.trim())
    .filter(Boolean);
}

export function chooseRandomChoice(choices, random = Math.random) {
  if (choices.length < 2) {
    throw new RangeError("Se necesitan al menos dos opciones.");
  }

  return choices[Math.floor(random() * choices.length)];
}
