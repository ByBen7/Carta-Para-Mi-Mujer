const boton = document.getElementById("abrirCarta");

const inicio = document.getElementById("inicio");

const carta = document.getElementById("carta");

boton.addEventListener("click",()=>{

    inicio.style.display="none";

    carta.style.display="block";

});