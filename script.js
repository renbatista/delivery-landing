//============================================
// 1. ABRIR E FECHAR O CARRINHO LATERAL
//============================================

const btnAbrirCarrinho = document.getElementById('btn-abrir-carrinho');
const btnFecharCarrinho = document.getElementById('btn-fechar-carrinho');
const overlayCarrinho = document.getElementById('overlay-carrinho');
const carrinhoLateral = document.getElementById('carrinho-lateral');

function abrirCarrinho(){
    carrinhoLateral.classList.add('aberto');
    overlayCarrinho.classList.add('ativo');
}

function fecharCarrinho(){
    carrinhoLateral.classList.remove('aberto');
    overlayCarrinho.classList.remove('ativo');
}

btnAbrirCarrinho.addEventListener('click', abrirCarrinho);
btnFecharCarrinho.addEventListener('click', fecharCarrinho);
overlayCarrinho.addEventListener('click', fecharCarrinho);

//============================================
// 2. FILTRO DE CATEGORIAS DO CARDAPIO
//============================================
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const cardsProduto = document.querySelectorAll('.card-produto');

botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    const categoriaSelecionada = botao.dataset.categoria;
    cardsProduto.forEach((card) => {
            if(categoriaSelecionada === 'todos' || card.dataset.categoria === categoriaSelecionada){
                card.style.display = 'flex';     
            }else{
                card.style.display = 'none'
            }
        })
    })
})

//============================================
// 2. LOGICA DO CARRINHO DE COMPRAS
//============================================

let carrinho = [];

const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const containerItensCarrinho = document.getElementById('itens-carrinho');
const contadorCarrinho = document.getElementById('contador-carrinho');
const valorTotalElemento = document.getElementById('valor-total');

botoesAdicionar.forEach((botao) => {
    botao.addEventListener('click', ()=> {
        const nome = botao.dataset.nome;
        const preco = parseFloat(botao.dataset.preco);

        const itemExistente = carrinho.find((item) => item.nome === nome);

        if (itemExistente){
            itemExistente.quantidade += 1;
        }else {
            carrinho.push({nome: nome, preco: preco, quantidade: 1});
        }

        atualizarCarrinho();
        
    });
});

function atualizarCarrinho(){
    containerItensCarrinho.innerHTML = '';

    let total = 0;
    let quantidadeTotal = 0;

    if(carrinho.length === 0){
       containerItensCarrinho.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
    } else {
        carrinho.forEach((item, index) => {
            total += item.preco * item.quantidade;
            quantidadeTotal += item.quantidade;

            containerItensCarrinho.innerHTML += `
                <div class="item-carrinho">
                    <div class="item-info">
                        <h4>${item.quantidade}x ${item.nome}</h4>
                        <span>R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
                    </div>
                    <button class="btn-remover" onclick="removerItem(${index})" aria-label="Remover item">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>`;
        });
    }

    contadorCarrinho.textContent = quantidadeTotal;
    valorTotalElemento.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function removerItem(index){
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

const btnFinalizar = document.getElementById('btn-finalizar-pedido');
const inputNome = document.getElementById('nome-cliente');
const selectPagamento = document.getElementById('forma-pagamento');
const inputEndereco = document.getElementById('endereco-entrega');

btnFinalizar.addEventListener('click', () =>{
    const nomeCliente = inputNome.value.trim();
    const endereco = inputEndereco.value.trim();
    const pagamento = selectPagamento.value;

    if(carrinho.length === 0){
        alert('Seu carrinho está vazio! Adicione pelo menos um item');
        return;
    }

    if (nomeCliente === '') {
        alert('Por favor, informe seu nome.');
        inputNome.focus();
        return;
    }

    if (endereco == ''){
        alert('Por favor, informe o endereço de entrega');
        inputEndereco.focus();
        return;
    }

    let mensagem = '*NOVO PEDIDO - BRAVA BURGER* \n\n';

    carrinho.forEach((item) => {
        const subtotal = (item.preco * item.quantidade).toFixed(2).replace('.', ',');
        mensagem += `. ${item.quantidade}x ${item.nome} - R$ ${subtotal}\n`;
    });

    mensagem += `\n*Cliente:* ${nomeCliente}`;
    mensagem += `\n*Total:* ${valorTotalElemento.textContent}`;
    mensagem += `\n*Pagamento:* ${pagamento}`;
    mensagem += `\n*Endereço:* ${endereco}`;

    const numeroWhatsApp = '5521999999999';
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(urlWhatsApp, '_blank');


});