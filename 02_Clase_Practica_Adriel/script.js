let indice = 0;
const imagenes = document.getElementById("imagenes");
const total = document.querySelectorAll(".imagenes img").length;
const indicadores = document.getElementById("indicadores");

// Crear los puntos indicadores dinámicamente
for (let i = 0; i < total; i++) {
    const punto = document.createElement("span");
    punto.addEventListener("click", () => irA(i));
    indicadores.appendChild(punto);
}
actualizarIndicadores();

function mostrarImagen() {
    const desplazamiento = -indice * 700;
    imagenes.style.transform = `translateX(${desplazamiento}px)`;
    actualizarIndicadores();
}

function siguiente() {
    indice = (indice + 1) % total;
    mostrarImagen();
}

function anterior() {
    indice = (indice - 1 + total) % total;
    mostrarImagen();
}

function irA(i) {
    indice = i;
    mostrarImagen();
}

function actualizarIndicadores() {
    const puntos = document.querySelectorAll(".indicadores span");
    puntos.forEach((p, i) => {
        p.classList.toggle("activo", i === indice);
    });
}
