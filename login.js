
// Obtener los elementos del formulario
const loginForm = document.getElementById("loginForm");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const mensajeError = document.getElementById("mensajeError");
const mostrarPassword = document.getElementById("mostrarPassword");

// Credenciales de demostración
const usuarioValido = "admin@unipacifico.edu.co";
const passwordValida = "Admin123";

// Mostrar u ocultar contraseña
mostrarPassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        mostrarPassword.textContent = "Ocultar";

    } else {

        password.type = "password";
        mostrarPassword.textContent = "Mostrar";

    }

});

// Validar inicio de sesión
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const usuarioIngresado = correo.value.trim();
    const passwordIngresada = password.value;

    // Verificar las credenciales
    if (usuarioIngresado === usuarioValido &&
        passwordIngresada === passwordValida) {

        // Guardar la sesión de demostración
        sessionStorage.setItem("sesionActiva", "true");
        sessionStorage.setItem("usuario", usuarioIngresado);
        sessionStorage.setItem("rol", "Administrador");

        // Ir al panel administrativo
        window.location.href = "dashboard.html";

    } else {

        mensajeError.textContent =
            "Correo institucional o contraseña incorrectos.";

    }

});

// Limpiar el mensaje de error al escribir
correo.addEventListener("input", function () {
    mensajeError.textContent = "";
});

password.addEventListener("input", function () {
    mensajeError.textContent = "";
});
