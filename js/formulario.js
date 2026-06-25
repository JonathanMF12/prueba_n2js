// Implementar formulario
if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

const nombreGuardado = localStorage.getItem("nombreUsuario") || "Usuario";
document.getElementById("nombreUsuario").textContent = nombreGuardado;

const btnComprar = document.getElementById("btnComprar");
const contenedorErrores = document.getElementById("errores");

btnComprar.addEventListener("click", (evento) => {
    evento.preventDefault();
    contenedorErrores.innerHTML = "";

    const nombreCliente = document.getElementById("nombre").value.trim();
    const pelicula = document.getElementById("pelicula").value;
    const cantidad = document.getElementById("cantidad").value.trim();
    const sala = document.getElementById("sala").value;
    const pago = document.getElementById("pago").value;

    let errores = [];

    if (nombreCliente === "") {
        errores.push("Debes ingresar el nombre del cliente");
    }
    if (pelicula === "") {
        errores.push("Debes seleccionar una película");
    }
    if (cantidad === "" || Number(cantidad) < 1) {
        errores.push("Debes ingresar una cantidad válida de entradas");
    }
    if (sala === "") {
        errores.push("Debes seleccionar un tipo de sala");
    }
    if (pago === "") {
        errores.push("Debes seleccionar un método de pago");
    }

    if (errores.length === 0) {
        localStorage.setItem("nombreCliente", nombreCliente);
        localStorage.setItem("pelicula", pelicula);
        localStorage.setItem("cantidadEntradas", cantidad);
        localStorage.setItem("sala", sala);
        localStorage.setItem("pago", pago);
        window.location.href = "exito.html";
        return;
    }

    contenedorErrores.innerHTML = `
        <ul>
            ${errores.map(error => `<li>${error}</li>`).join("")}
        </ul>
    `;
});
