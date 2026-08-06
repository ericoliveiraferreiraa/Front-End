// const botao = document.getElementById("meuBotao");

// botao.addEventListener("mouseenter", function() {
//     botao.style.backgroundColor = "silver";
//     botao.style.color = "black";
// });

// botao.addEventListener("mouseleave", function() {
//     botao.style.backgroundColor = "";
//     botao.style.color = "";
// });




const imagens = [

    "https://www.zapimoveis.com.br/blog/wp-content/uploads/2024/07/baladas-em-sp.jpg",
    "https://www.baressp.com.br/bares/fotos2/andro.jpg",
    "https://www.jucanabalada.com.br/wp-content/uploads/2020/03/pacha.jpg"
    
];

const imgElemento = document.getElementById("imagemCarrossel");
let indiceAtual = 0;


function mudarFoto() {

    indiceAtual = indiceAtual +1;  

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    imgElemento.src = imagens[indiceAtual];
}

setInterval(mudarFoto, 3000);