import { tarjetas } from "./render.js";
import { validarFormularios } from "./regex.js";
import { cerrarModal } from "./modal.js";

tarjetas();
validarFormularios();
cerrarModal();

//Filtro de series por plataforma
let botones = document.querySelectorAll(".filtersort button");
let series = document.querySelectorAll(".grid-item");

botones.forEach((boton) => {
	boton.addEventListener("click", () => {
		let filtro = boton.dataset.filter;

		//Muestra solo las series que tienen la clase del filtro
		series.forEach((serie) => {
			serie.style.display = serie.classList.contains(filtro) ? "block" : "none";
		});

		//Marca el boton seleccionado
		botones.forEach((b) => b.classList.remove("activo"));
		boton.classList.add("activo");
	});
});
