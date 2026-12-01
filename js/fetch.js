//Fetch JSON
export async function leerFichero() {
	try {
		//Espera cargar el JSON
		let response = await fetch("json/invitados.json");
		//Espera a leer JSON
		let data = await response.json();

		return data;
	} catch (error) {
		console.error(error);
	}
}
