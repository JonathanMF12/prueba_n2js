if (localStorage.getItem("sesionActiva") !== "true") {
    window.location.href = "login.html";
}

const nombreCliente = localStorage.getItem("nombreCliente") || "";
const pelicula = localStorage.getItem("pelicula") || "";
const cantidadEntradas = localStorage.getItem("cantidadEntradas") || "";
const sala = localStorage.getItem("sala") || "";
const pago = localStorage.getItem("pago") || "";

document.getElementById("dato1").textContent = nombreCliente;
document.getElementById("dato2").textContent = pelicula;
document.getElementById("dato3").textContent = cantidadEntradas;
document.getElementById("dato4").textContent = sala;
document.getElementById("dato5").textContent = pago;

document.getElementById("btnCerrar").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "login.html";
});
