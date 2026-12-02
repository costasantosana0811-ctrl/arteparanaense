const botoesCurtir = document.querySelectorAll(".curtir");
botoesCurtir.forEach(function(botaoCurtir){
let curtir = false;
botaoCurtir.addEventListener("click", curtir, alternarCurtida);
function alternarCurtidacurtir(){
    const contador = botaoCurtir.querySelector("span");
    if(curtiu == false){
        contador.textContent + 1;
        curtiu = true;}
        else{
            contador.textContent - 1;
            curtiu = false;
        }
}
});

const btnTema = document.querySelector(".btn-tema");
btnTema.addEventListener("click", mudarTema);
function mudarTema(){
    document.body.classList.toggle("tema-escuro");
}