import { leerFichero } from "./fetch.js";
import { abrirModal } from "./modal.js";

export async function tarjetas() {

	let datos = await leerFichero();

	let convidatsContainer = document.querySelector("#artistes");

	datos.convidats.forEach((valor) => {
		let card = document.createElement("article");
		let imgConvidat = document.createElement("img");
		let nomConvidat = document.createElement("h3");
		let descripcioConvidat = document.createElement("p");
		let botonModal = document.createElement("button");

		card.classList.add("tarjeta");

		imgConvidat.src = valor.img.src;
		imgConvidat.srcset = valor.img.srcset;
		imgConvidat.alt = valor.img.alt;

		nomConvidat.textContent = valor.nom;

		descripcioConvidat.textContent = valor.descripcio;

		botonModal.textContent = valor.modal;
		botonModal.classList.add("button-modal");
		//Al hacer clic abre la modal con los datos de este invitado
		botonModal.addEventListener("click", () => abrirModal(valor));

		card.appendChild(imgConvidat);
		card.appendChild(nomConvidat);
		card.appendChild(descripcioConvidat);
		card.appendChild(botonModal);
		convidatsContainer.appendChild(card);
	});
}
