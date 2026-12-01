//Comprueba si el email es valido
export function eMail(email) {
	return /^[\w.-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}$/i.test(email);
}

//Valida los dos formularios de newsletter
export function validarFormularios() {
	let formularios = document.querySelectorAll(".formulario");

	formularios.forEach((form) => {
		form.addEventListener("submit", (e) => {
			//Evita que se envie el formulario
			e.preventDefault();

			let email = form.querySelector("input[type='email']").value;
			let check = form.querySelector("input[type='checkbox']").checked;
			let mensaje = form.querySelector(".mensaje");

			if (!eMail(email)) {
				mensaje.textContent = "El correu no és vàlid.";
				mensaje.className = "mensaje error";
			} else if (!check) {
				mensaje.textContent = "Has d'acceptar la política de privacitat.";
				mensaje.className = "mensaje error";
			} else {
				mensaje.textContent = "T'has donat d'alta correctament!";
				mensaje.className = "mensaje ok";
				form.reset();
			}
		});
	});
}
