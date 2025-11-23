let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona um listener para o evento de carregar o DOM e iniciar a busca
document.addEventListener("DOMContentLoaded", iniciar);

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciar() {
    iniciarBusca();
    const searchInput = document.querySelector("#search-input"); // Assumindo que existe um <input id="search-input"> no seu HTML
    if (searchInput) {
        searchInput.addEventListener("input", handleSearch);
    }
}

function handleSearch(event) {
    const termoBusca = event.target.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa o container antes de renderizar novos cards
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>Ano de criação: ${dado.ano_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}
