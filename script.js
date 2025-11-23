let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adicione um <input> com id="caixa-busca" no seu HTML para a busca funcionar.
const caixaBusca = document.querySelector("#caixa-busca");
const botaoBusca = document.querySelector("#botao-busca");

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    // Adiciona o evento de 'click' para filtrar os cards quando o botão é pressionado
    botaoBusca.addEventListener("click", () => {
        const termoBusca = caixaBusca.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            const nome = dado.nome.toLowerCase();
            const descricao = dado.descricao.toLowerCase();
            // Retorna true se o nome ou a descrição incluírem o termo da busca
            return nome.includes(termoBusca) || descricao.includes(termoBusca);
        });
        renderizarCards(dadosFiltrados);
    });
}

function renderizarCards(dadosParaRenderizar) {
    // Limpa o container para evitar duplicar os cards
    cardContainer.innerHTML = "";

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Criação:</strong> ${dado.data_criacao || dado.ano || 'N/A'}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a> 
            `;
        cardContainer.appendChild(article);
    }
}

// Inicia a aplicação ao chamar a função para carregar os dados e configurar a busca.
iniciarBusca();
