document.addEventListener("DOMContentLoaded", () => {
  
     const formulario = document.querySelector("form")
     const button = document.querySelector("button")
     const p = document.querySelector(".resultado p")
    

     formulario.addEventListener("submit", (event) => {
        event.preventDefault()
     })

     button.addEventListener("click", ()=>{
        
        const peso = Number(document.getElementById("peso").value)
        const altura = Number(document.getElementById("altura").value)
         let imc = peso / (altura * altura)
        p.innerHTML=imc 
         if (imc < 18.5) {
             p.innerHTML = "Abaixo do peso"
         }
         else if(imc>=18.5 && imc<24.9){
            p.innerHTML = "Peso normal"
         }
         else if (imc >= 25 && imc < 29.9) {
             p.innerHTML = "Sobre Peso "
         }
         else if (imc >= 30 && imc < 34.9) {
             p.innerHTML = "Obesidade "
         }
         else if (imc >=34.9) {
             p.innerHTML = "Obesidade Morbida "
         }


    })

  

})
