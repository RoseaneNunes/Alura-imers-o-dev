let cardContainer = document.querySelector(".card-Container")
let dados = []
let contador = 0;

// Elementos da tela de detalhes
const detalhesContainer = document.getElementById("detalhes-container");
const detalhesImagem = document.getElementById("detalhes-imagem");
const detalhesTitulo = document.getElementById("detalhes-titulo");
const detalhesDescricao = document.getElementById("detalhes-descricao");
const detalhesLink = document.getElementById("detalhes-link");


async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    mostrarDetalhes(dados[0]); // Mostra o primeiro jogo inicialmente
    redenrizarCards(dados);
    renderizarTags();

    let caixaBusca = document.getElementById("caixa-busca");
    caixaBusca.addEventListener("keyup", buscar);
}

function redenrizarCards(dadosParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    dadosParaRenderizar.forEach((dado, index) => {
        let article = document.createElement("article")
        article.classList.add("card")
        article.dataset.index = index; // Adiciona o índice do dado original
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>
            ${dado.descricao}
        </p>
        <a href="${dado.link}" target="_blank" onclick="event.stopPropagation()"> Loja </a>
        `;

        article.addEventListener("click", () => {
            mostrarDetalhes(dado);
            detalhesContainer.scrollIntoView({ behavior: 'smooth' });
            contador = dado.id;
        });

        cardContainer.appendChild(article);
    });
}

function buscar() {
    let valorBusca = document.getElementById("caixa-busca").value.toLowerCase();

    let dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(valorBusca) ||
            dado.descricao.toLowerCase().includes(valorBusca);
    });

    redenrizarCards(dadosFiltrados);
    mostrarDetalhes(dadosFiltrados[0]);
}

function renderizarTags() {
    const carouselContainer = document.createElement('div');
    carouselContainer.classList.add('tags-carousel-container');

    const scrollLeftBtn = document.createElement('button');
    scrollLeftBtn.textContent = '<';
    scrollLeftBtn.id = 'scroll-left-btn';

    const scrollRightBtn = document.createElement('button');
    scrollRightBtn.textContent = '>';
    scrollRightBtn.id = 'scroll-right-btn';

    const tagsViewport = document.createElement('div');
    tagsViewport.classList.add('tags-viewport');

    const tagsWrapper = document.createElement('div');
    tagsWrapper.classList.add('tags-wrapper');

    carouselContainer.appendChild(scrollLeftBtn);
    carouselContainer.appendChild(tagsViewport);
    tagsViewport.appendChild(tagsWrapper);
    carouselContainer.appendChild(scrollRightBtn);

    cardContainer.parentNode.insertBefore(carouselContainer, cardContainer);

    const todasAsTags = dados.flatMap(dado => dado.tags);
    const tagsUnicas = [...new Set(todasAsTags)];

    const btnTodos = document.createElement('button');
    btnTodos.textContent = 'Todos';
    btnTodos.addEventListener('click', () => {
        redenrizarCards(dados);
        if (dados.length > 0) mostrarDetalhes(dados[0]);
    });
    tagsWrapper.appendChild(btnTodos);

    tagsUnicas.forEach(tag => {
        const btnTag = document.createElement('button');
        btnTag.textContent = tag;
        btnTag.addEventListener('click', () => filtrarPorTag(tag));
        tagsWrapper.appendChild(btnTag);
    });

    let scrollAmount = 0;
    const scrollStep = 150;

    scrollRightBtn.addEventListener('click', () => {
        const maxScroll = tagsWrapper.scrollWidth - tagsViewport.clientWidth;
        scrollAmount = Math.min(scrollAmount + scrollStep, maxScroll);
        tagsWrapper.style.transform = `translateX(-${scrollAmount}px)`;
    });

    scrollLeftBtn.addEventListener('click', () => {
        scrollAmount = Math.max(scrollAmount - scrollStep, 0);
        tagsWrapper.style.transform = `translateX(-${scrollAmount}px)`;
    });
}

function filtrarPorTag(tag) {
    const dadosFiltrados = dados.filter(dado => dado.tags.includes(tag));
    redenrizarCards(dadosFiltrados);
    if (dadosFiltrados.length > 0) {
        mostrarDetalhes(dadosFiltrados[0]);
    }
}

function mostrarDetalhes(dado) {
    detalhesImagem.src = dado.imagem;
    detalhesTitulo.textContent = dado.nome;
    detalhesDescricao.textContent = dado.descricao;
    detalhesLink.href = dado.link;
}

async function proximoJogo(){
     animarBotaoE("btnProximo")
    setTimeout(() => {
 if(contador<dados.length-1){
        contador = contador + 1;
        }
    else{
        contador = 0;
    }
    mostrarDetalhes(dados[contador])  
}, 1000);
         
}

function anteriorJogo(){
     animarBotaoD("btnAnterior")
     setTimeout(() => {
    if(contador > 0 ){
        contador = contador - 1;
        }
    else{
        contador = dados.length-1;
    }
    mostrarDetalhes(dados[contador])
    }, 1000);       
}

function animarBotaoE(id) {
    const btn = document.getElementById(id);

    btn.classList.remove("btn-animacaoE"); // reseta caso já tenha animado antes
    void btn.offsetWidth;                 // truque para forçar reflow
    btn.classList.add("btn-animacaoE");    // aplica de novo
}

function animarBotaoD(id) {
    const btn = document.getElementById(id);

    btn.classList.remove("btn-animacaoD"); // reseta caso já tenha animado antes
    void btn.offsetWidth;                 // truque para forçar reflow
    btn.classList.add("btn-animacaoD");    // aplica de novo
}



iniciarBusca();
