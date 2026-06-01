function generarSensi() {

    document.getElementById("general").textContent =
        Math.floor(Math.random() * 20) + 80;

    document.getElementById("rojo").textContent =
        Math.floor(Math.random() * 20) + 80;

    document.getElementById("mira2x").textContent =
        Math.floor(Math.random() * 20) + 70;

    document.getElementById("mira4x").textContent =
        Math.floor(Math.random() * 20) + 60;

    document.getElementById("franco").textContent =
        Math.floor(Math.random() * 20) + 40;

    document.getElementById("camara").textContent =
        Math.floor(Math.random() * 20) + 80;

    document.getElementById("boton").textContent =
        Math.floor(Math.random() * 20) + 40 + "%";

    document.getElementById("dpi").textContent =
        Math.floor(Math.random() * 300) + 400;
}