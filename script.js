// Importa o array de produtos do novo arquivo
// import { produtos } from './produtos.js'; // Esta linha não é necessária se o arquivo for carregado antes no HTML
// O array "produtos" agora está disponível globalmente graças à forma como é carregado no HTML.

// Selecionando os elementos HTML
const carrosselProdutos = document.getElementById('carrossel-produtos');
const listaProdutos = document.getElementById('lista-produtos');
const promocaoProdutos = document.getElementById('promocao-produtos');
const campoBusca = document.getElementById('campo-busca');
const botaoPrev = document.getElementById('botao-prev');
const botaoNext = document.getElementById('botao-next');

// Selecionando os novos elementos para o orçamento
const listaOrcamento = document.getElementById('lista-orcamento');
const totalOrcamento = document.getElementById('total-orcamento');
const btnGerarOrcamento = document.getElementById('btn-gerar-orcamento');
const modalOrcamento = document.getElementById('modal-orcamento');
const spanFechar = document.getElementsByClassName('fechar')[0];
const conteudoModal = document.getElementById('conteudo-modal');
const btnCopiarOrcamento = document.getElementById('btn-copiar-orcamento');


let currentIndex = 0;
// Novo array para armazenar os produtos do orçamento
let produtosOrcamento = [];

// Funções de Gerenciamento do Orçamento
function adicionarAoOrcamento(produto) {
    const produtoExistente = produtosOrcamento.find(item => item.nome === produto.nome);
    if (!produtoExistente) {
        produtosOrcamento.push({ ...produto, quantidade: 1 });
    } else {
        produtoExistente.quantidade++;
    }
    exibirOrcamento();
}

function removerDoOrcamento(nomeProduto) {
    produtosOrcamento = produtosOrcamento.filter(item => item.nome !== nomeProduto);
    exibirOrcamento();
}

function exibirOrcamento() {
    listaOrcamento.innerHTML = '';
    let total = 0;
    
    produtosOrcamento.forEach(item => {
        const precoUnidade = item.precoAtacado;
        const subtotal = precoUnidade * item.quantidade;
        total += subtotal;
        
        const itemLista = document.createElement('li');
        itemLista.classList.add('item-orcamento');
        itemLista.innerHTML = `
            <span>${item.nome} (x${item.quantidade})</span>
            <span>R$ ${(subtotal).toFixed(2).replace('.', ',')}</span>
            <button class="remover-item" data-nome="${item.nome}">Remover</button>
        `;
        listaOrcamento.appendChild(itemLista);
    });

    totalOrcamento.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
    
    // Adicionar listeners para os botões de remover
    document.querySelectorAll('.remover-item').forEach(button => {
        button.addEventListener('click', (e) => {
            removerDoOrcamento(e.target.dataset.nome);
        });
    });
}

function gerarOrcamentoTexto() {
    let texto = "Aranha Supermercados\n";
    texto += "Vendedor: Lincoln\n\n";
    texto += "Produtos:\n\n";
    let total = 0;
    
    produtosOrcamento.forEach(item => {
        const precoUnidade = item.precoAtacado;
        const subtotal = precoUnidade * item.quantidade;
        total += subtotal;
        texto += `${item.nome} (x${item.quantidade}) - R$ ${(subtotal).toFixed(2).replace('.', ',')}\n`;
    });
    
    texto += `\nValor total: R$ ${total.toFixed(2).replace('.', ',')}`;
    
    return texto;
}

// Funções para exibir os produtos
function exibirProdutosCarrossel() {
    carrosselProdutos.innerHTML = '';
    
    produtos.forEach(produto => {
        const cartaoProduto = document.createElement('div');
        cartaoProduto.classList.add('cartao-produto');
        
        cartaoProduto.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h2>${produto.nome}</h2>
            <p>${produto.descricao}</p>
            <p class="preco">Preço Atacado: ${produto.preco}</p>
            <button class="adicionar-orcamento" data-nome="${produto.nome}">Adicionar ao Orçamento</button>
        `;
        
        carrosselProdutos.appendChild(cartaoProduto);
    });
    
    document.querySelectorAll('.adicionar-orcamento').forEach(button => {
        button.addEventListener('click', (e) => {
            const produtoSelecionado = produtos.find(p => p.nome === e.target.dataset.nome);
            if (produtoSelecionado) {
                adicionarAoOrcamento(produtoSelecionado);
            }
        });
    });

    atualizarCarrossel();
}


function exibirListaProdutos(termoBusca = '') {
    listaProdutos.innerHTML = '';
    
    const termo = termoBusca.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => 
        produto.nome.toLowerCase().includes(termo) ||
        (produto.descricao && produto.descricao.toLowerCase().includes(termo))
    );

    const produtosParaExibir = produtosFiltrados.slice(0, 5);
    
    produtosParaExibir.forEach(produto => {
        const itemLista = document.createElement('li');
        itemLista.classList.add('item-lista-produto');
        
        itemLista.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div>
                <h3>${produto.nome}</h3>
                <p class="preco-lista">Preço Atacado: ${produto.preco}</p>
                <p>${produto.descricao ? produto.descricao : ''}</p>
            </div>
            <button class="adicionar-orcamento" data-nome="${produto.nome}">Adicionar ao Orçamento</button>
        `;
        
        listaProdutos.appendChild(itemLista);
    });

    if (produtosFiltrados.length > 5) {
        const verTodosBtn = document.createElement('button');
        verTodosBtn.textContent = 'Ver todos os produtos';
        verTodosBtn.classList.add('ver-todos-btn');
        verTodosBtn.addEventListener('click', () => {
            exibirTodosProdutos(produtosFiltrados);
        });
        listaProdutos.appendChild(verTodosBtn);
    }
    
    document.querySelectorAll('.adicionar-orcamento').forEach(button => {
        button.addEventListener('click', (e) => {
            const produtoSelecionado = produtos.find(p => p.nome === e.target.dataset.nome);
            if (produtoSelecionado) {
                adicionarAoOrcamento(produtoSelecionado);
            }
        });
    });
}

function exibirTodosProdutos(produtosParaExibir) {
    listaProdutos.innerHTML = '';

    produtosParaExibir.forEach(produto => {
        const itemLista = document.createElement('li');
        itemLista.classList.add('item-lista-produto');
        
        itemLista.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div>
                <h3>${produto.nome}</h3>
                <p class="preco-lista">Preço Atacado: ${produto.preco}</p>
                <p>${produto.descricao ? produto.descricao : ''}</p>
            </div>
            <button class="adicionar-orcamento" data-nome="${produto.nome}">Adicionar ao Orçamento</button>
        `;
        
        listaProdutos.appendChild(itemLista);
    });

    document.querySelectorAll('.adicionar-orcamento').forEach(button => {
        button.addEventListener('click', (e) => {
            const produtoSelecionado = produtos.find(p => p.nome === e.target.dataset.nome);
            if (produtoSelecionado) {
                adicionarAoOrcamento(produtoSelecionado);
            }
        });
    });
}

campoBusca.addEventListener('input', (event) => {
    exibirListaProdutos(event.target.value);
});

function atualizarCarrossel() {
    const offset = -currentIndex * 100;
    carrosselProdutos.style.transform = `translateX(${offset}%)`;
}

botaoNext.addEventListener('click', () => {
    if (currentIndex < produtos.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    atualizarCarrossel();
});

botaoPrev.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = produtos.length - 1;
    }
    atualizarCarrossel();
});

document.addEventListener('DOMContentLoaded', () => {
    exibirProdutosCarrossel();
    exibirListaProdutos();
});

btnGerarOrcamento.addEventListener('click', () => {
    if (produtosOrcamento.length === 0) {
        alert("Adicione produtos ao orçamento antes de gerar!");
        return;
    }

    const textoOrcamento = gerarOrcamentoTexto();
    conteudoModal.textContent = textoOrcamento;
    modalOrcamento.style.display = "block";
});

spanFechar.addEventListener('click', () => {
    modalOrcamento.style.display = "none";
});

window.addEventListener('click', (event) => {
    if (event.target == modalOrcamento) {
        modalOrcamento.style.display = "none";
    }
});

btnCopiarOrcamento.addEventListener('click', () => {
    const textoParaCopiar = conteudoModal.textContent;
    
    navigator.clipboard.writeText(textoParaCopiar)
        .then(() => {
            alert('Orçamento copiado para a área de transferência!');
        })
        .catch(err => {
            console.error('Erro ao copiar o texto:', err);
            alert('Erro ao copiar o orçamento. Tente novamente.');
        });
});