// Cambiar el tipo de estudio seleccionado en el buscador.
let pestanas = document.querySelectorAll(".pestanas button");
let tipoEstudio = document.getElementById("tipoEstudio");

for (let pestana of pestanas) {
    pestana.addEventListener("click", function () {
        for (let otra of pestanas) {
            otra.classList.remove("seleccionado");
            otra.setAttribute("aria-pressed", "false");
        }
        pestana.classList.add("seleccionado");
        pestana.setAttribute("aria-pressed", "true");
        tipoEstudio.value = pestana.dataset.tipo;
    });
}

// Mostrar u ocultar el menú de perfil.
let botonPerfil = document.getElementById("botonPerfil");
let menuPerfil = document.getElementById("menuPerfil");

botonPerfil.addEventListener("click", function () {
    menuPerfil.hidden = !menuPerfil.hidden;
    botonPerfil.setAttribute("aria-expanded", String(!menuPerfil.hidden));
});

// Cerrar el menú al pulsar fuera de él.
document.addEventListener("click", function (e) {
    if (!botonPerfil.contains(e.target) && !menuPerfil.contains(e.target)) {
        menuPerfil.hidden = true;
        botonPerfil.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menuPerfil.hidden) {
        menuPerfil.hidden = true;
        botonPerfil.setAttribute("aria-expanded", "false");
        botonPerfil.focus();
    }
});
