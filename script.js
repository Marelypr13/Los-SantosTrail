const contenedor = document.querySelector("#cajapatrocinos");
const pista = document.querySelector(".patrocinios");
const items = pista.children;
let indice = 0;

function visibles() {
    return parseInt(getComputedStyle(contenedor).getPropertyValue("--visibles"));
}

function mover() {
    const maximo = items.length - visibles();
    indice = indice >= maximo ? 0 : indice + 1;
    pista.style.transform = `translateX(-${indice * (100 / visibles())}%)`;
}

setInterval(mover, 2500);
// abrir la ventana de pago
var pago = document.getElementById("pago");
var botones = document.querySelectorAll(".btn a");

for (var i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", abrirpago);
}

function abrirpago(evento) {
    evento.preventDefault();
    pago.classList.add("abierto");
}
// boton del formulario
function abrirformulario() {
    pago.classList.add("abierto");
}

// cerrar la ventana de pago
function cerrarpago() {
    pago.classList.remove("abierto");
}

// boton comprar
function comprar(numero) {
    document.getElementById("cesta" + numero).classList.remove("oculto");
    document.getElementById("vacio").classList.add("oculto");
    document.getElementById("sinpe").scrollIntoView();
}
// menu hamburguesa
var menu = document.getElementById("menu");
var boton = document.getElementById("boton");

function abrirmenu() {
    menu.classList.toggle("mostrar");
}

function cerrarmenu() {
    menu.classList.remove("mostrar");
}

boton.onclick = abrirmenu;
menu.onclick = cerrarmenu;