
const imagens =[
"7deOuro.jpg",
"7deOuro.jpg",

"8deCopas.jpg",
"8deCopas.jpg",

"7dePaus.jpg",
"7dePaus.jpg",

"AdePaus.jpg",
"AdePaus.jpg"

]
imagens.sort(() => Math.random() - 0.5);

const cartas = document.querySelectorAll(".carta");
cartas.forEach((carta, indice) => {

    carta.imagem = imagens[indice];

});
cartas.forEach(carta => {
    carta.addEventListener("click",virarCarta);
    function virarCarta() {
    carta.src = "imagens/" + carta.imagem;
}
});

