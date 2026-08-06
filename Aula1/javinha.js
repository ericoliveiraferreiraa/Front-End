function mensagem() {
    let nome = prompt("Digite seu nome");
    if (nome) {
        alert("Parabéns, " + nome + ", você ganhou um iphone 14 pro max");
    }
   
}

function trocarcor() {

    if (document.body.style.backgroundColor === "black") {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    } else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    }
}

function trocar() {

    document.getElementById("foto").src = "https://www.allrecipes.com/thmb/qq9s8jlKplKUDEo3Gtk15EAJpHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ALR-recipe-24700-churros-VAT-hero-03-4x3-a7f6af1860934b0385f84ab9f13f2613.jpg";

}

function trocarlista() {

    document.getElementById("lista").innerHTML = "<li>Churros</li><li>Chocolate</li><li>Leite condensado</li><li>Doce de leite</li>";

}

