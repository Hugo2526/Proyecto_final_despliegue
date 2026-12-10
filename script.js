"use strict";

import { chooseRandomChoice, parseChoices } from "./choice.js";

const form = document.querySelector("#choice-form");
const choicesInput = document.querySelector("#choices");
const statusMessage = document.querySelector("#status");
const winnerMessage = document.querySelector("#winner");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const choices = parseChoices(choicesInput.value);

  winnerMessage.textContent = "";

  if (choices.length < 2) {
    statusMessage.textContent = "Escribe al menos dos opciones para poder elegir.";
    choicesInput.focus();
    return;
  }

  const winner = chooseRandomChoice(choices);
  statusMessage.textContent = "La opción elegida es:";
  winnerMessage.textContent = winner;
});
