let modal = document.querySelector("#modal");

//Rellena la modal con los datos del invitado y la abre
export function abrirModal(valor) {
	document.querySelector("#modal-img").src = valor.img.src;
	document.querySelector("#modal-img").alt = valor.img.alt;
	document.querySelector("#modal-nom").textContent = valor.nom;
	document.querySelector("#modal-bio").textContent = valor.bio;

	modal.showModal();
}

//Boton de cerrar (la tecla Esc ya la gestiona el <dialog>)
export function cerrarModal() {
	document.querySelector(".cerrar").addEventListener("click", () => {
		modal.close();
	});
}
