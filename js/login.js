// Implementar login
const btnIngresar = document.getElementById("btnIngresar");
const contenedorErrores = document.getElementById("errores");

btnIngresar.addEventListener("click", (evento) => {
    evento.preventDefault();
    contenedorErrores.innerHTML = "";

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();

    let errores = [];

    if (usuario === "") {
        errores.push("Debes ingresar un usuario");
    }
    if (contrasena === "") {
        errores.push("Debes ingresar una contraseña");
    }

    console.log("Usuario leído por JS:", usuario);
    console.log("Contraseña leída por JS:", contrasena);

    if (errores.length === 0) {
        if (usuario === "jonathan.molina" && contrasena === "JS2026JM09") {
            localStorage.setItem("sesionActiva", "true");
            localStorage.setItem("nombreUsuario", usuario);
            window.location.href = "formulario.html";
        } else {
            errores.push("Usuario o contraseña incorrectos");
        }
    }

    if (errores.length > 0) {
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;
    }
});
