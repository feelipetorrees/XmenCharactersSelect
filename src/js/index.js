/*OBJETIVO - 1

    1- Passar o mouse em cima do personagem e remover
    a classe selecionado e adicionar no personagem.

  OBJETIVO - 2 
    1 - Mudar o nome e a imagem do personagem selecionado   

*/


const listaPersonagens = document.querySelectorAll('.personagem')
console.log(listaPersonagens)





listaPersonagens.forEach((personagem) =>{
     
    personagem.addEventListener('mouseenter', () => {
    const personagemSelecionado = document.querySelector('.selecionado')
    personagemSelecionado.classList.remove('selecionado')

    const idDoElemento = personagem.getAttribute('id')
    
    const imagemDoPersonagem = document.querySelector('.personagem-grande')
    imagemDoPersonagem.src=`src/images/card-${idDoElemento}.png`
    
    const nomePersonagem = document.getElementById('nome-personagem')
    nomePersonagem.innerText = personagem.getAttribute('data-name')

    const descricaoPersonagem = document.getElementById('descricao-personagem')
    const dataDescription = personagem.getAttribute('data-description')

    descricaoPersonagem.innerText = dataDescription

    personagem.classList.add('selecionado')
})

})



