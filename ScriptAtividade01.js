document.addEventListener("DOMContentLoaded", () => {
    const ligar = document.querySelector(".ligar button")
    const foto = document.querySelector('.foto')

    ligar.addEventListener('click',() => {
        if(foto.src.includes("acessa")){
            foto.src="imagens/lampada.png"
        }else(
            foto.src="imagens/acessa.png"
        )
    })
    foto.addEventListener("dblclick", () => {
        foto.src = "imagens/quebrada.png";
        if(foto.src.includes("quebrada.png")){
            ligar.classList.add("none")
        }
        
})
})