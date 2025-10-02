document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.querySelector("form")
    const button = document.querySelector("button")
    const p = document.querySelector(".caixa2 p")
    const a = document.querySelector("input[type=number]")
    const caixa2 = document.querySelector(".caixa2")
    const caixa = document.querySelector(".caixa")
    const tentarDenovo = document.querySelector(".tentarDenovo")
    let tentativa = 1
    formulario.addEventListener("submit", (event) => {
        event.preventDefault()
    })

    button.addEventListener("click", () => {

       
        console.log(a.value)
        if (a.value== 9) {
            caixa2.classList.remove("hide")
            caixa.classList.add("hide")
            p.innerHTML="Voce acertou em "+tentativa+"vezes"
        }
       else{
        tentativa++

       }
    
    })
    tentarDenovo.addEventListener("click", () => {
        if(tentarDenovo){
            caixa.classList.remove("hide")
            caixa2.classList.add("hide")
        }

})})
