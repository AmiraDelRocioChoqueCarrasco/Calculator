import obtenerSaludo from "./saludador.js";

const nombreInput = document.querySelector("#nombre-input");
const horaInput = document.querySelector("#hora-input");
const generoSelect = document.querySelector("#genero-select");
const edadInput = document.querySelector("#edad-input");
const idiomaSelect = document.querySelector("#idioma-select");

const form = document.querySelector("#saludador-form");
const div = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = nombreInput.value.trim();
  // Si no ingresa hora, usa la hora actual del sistema
  const hora = horaInput.value !== "" ? Number(horaInput.value) : new Date().getHours();
  const genero = generoSelect.value;
  const edad = Number(edadInput.value);
  const idioma = idiomaSelect.value;

  const mensaje = obtenerSaludo(nombre, hora, genero, edad, idioma);

  div.innerHTML = "<p>" + mensaje + "</p>";
});