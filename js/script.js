
const produtos = [
    {
        id: 1,
        nome: "Duplo Cheddar",
        preco: 19.90,
        igredientes: [
            { nome: "Cheddar", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 2,
        nome: "Duplo tradicional",
        preco: 21.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 3,
        nome: "Duplo bacon",
        preco: 23.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },

    {
        id: 4,
        nome: "Artesanal original",
        preco: 25.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },

    {
        id: 5,
        nome: "Artesanal duplo",
        preco: 28.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 6,
        nome: "Big artesanaç",
        preco: 29.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 7,
        nome: "Tradicional completo",
        preco: 23.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 8,
        nome: "Cheese burguer",
        preco: 21.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    },
    {
        id: 9,
        nome: "Tradicional simples",
        preco: 21.90,
        igredientes: [
            { nome: "Queijo", preco: 2 },
            { nome: "Bacon", preco: 3 },
            { nome: "Ovo", preco: 2 }
        ]
    }
];



let produtoAtual = null;


function abrirModal(botao) {
    const id = botao.dataset.id;
    // Tirei o 'const' daqui para ele usar a variável global
    produtoAtual = produtos.find(p => p.id == id);

    let html = "";

    if (produtoAtual.igredientes) {
        produtoAtual.igredientes.forEach((ing, i) => {
            html += `
                <label style="display:block; margin:5px 0;">
                    <input type="checkbox" value="${i}">
                    ${ing.nome} (+R$ ${ing.preco.toFixed(2)})
                </label>
            `;
        });
    }

    Swal.fire({
        title: produtoAtual.nome,
        html: html,
        showCancelButton: true,
        confirmButtonText: "Adicionar ao carrinho",
        cancelButtonText: "Cancelar",
        focusConfirm: false,
        preConfirm: () => {
            const checkboxes = Swal.getPopup().querySelectorAll('input[type="checkbox"]:checked');
            let selecionados = [];

            checkboxes.forEach(cb => {
                const index = cb.value;
                selecionados.push(produtoAtual.igredientes[index]);
            });

            return selecionados;
        }
    }).then((result) => {
        // ESSA É A PARTE QUE FALTAVA!
        if (result.isConfirmed) {
            const ingredientesObjeto = result.value;

            let igredientesSelecionados = [];
            let totalAdicionais = 0;

            // Pega os ingredientes marcados no SweetAlert e soma os valores
            ingredientesObjeto.forEach(ing => {
                igredientesSelecionados.push(ing.nome);
                totalAdicionais += ing.preco;
            });

            // Monta o pedido igual você fazia antes
            const pedido = {
                nome: produtoAtual.nome,
                igredientes: igredientesSelecionados,
                total: produtoAtual.preco + totalAdicionais
            };

            // Salva no localStorage
            let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
            carrinho.push(pedido);
            localStorage.setItem("carrinho", JSON.stringify(carrinho));

            // Atualiza a tela do carrinho
            atualizarContadorCarrinho();
            carregarCarrinho();

            // Mostra um alerta bonitão de sucesso usando o próprio SweetAlert!
            Swal.fire({
                title: 'Adicionado!',
                text: 'Seu lanche foi para o carrinho.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}
function confirmarPedido() {

    const checkboxes = document.querySelectorAll("#listaIgredientes input");
    let igredientesSelecionados = [];
    let totalAdicionais = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            const ing = produtoAtual.igredientes[cb.value];
            igredientesSelecionados.push(ing.nome);
            totalAdicionais += ing.preco;
        }
    });

    const pedido = {
        nome: produtoAtual.nome,
        igredientes: igredientesSelecionados,
        total: produtoAtual.preco + totalAdicionais
    };

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(pedido);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("✅ Adicionado ao carrinho!");
    fecharModal();

    atualizarContadorCarrinho();
    carregarCarrinho();
}

function carregarCarrinho() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const lista = document.getElementById("listaCarrinho");
    const totalElemento = document.getElementById("total");

    if (!lista) return;

    lista.innerHTML = "";

    let totalFinal = 0;

    carrinho.forEach((item, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
      <strong>${item.nome}</strong><br>
      ${item.igredientes.join(", ") || "Sem adicionais"}<br>
      R$ ${item.total.toFixed(2)}
      <br>
      <button class="btn-danger" onclick="removerItem(${index})">Remover</button>
    `;

        lista.appendChild(li);

        totalFinal += item.total;
    });

    totalElemento.innerText = "Total: R$ " + totalFinal.toFixed(2);
}

function removerItem(index) {
    // Adiciona uma confirmação antes de apagar o item
    Swal.fire({
        title: 'Remover lanche?',
        text: "Tem certeza que deseja tirar este item do carrinho?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sim, remover!',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

            // Remove o item
            carrinho.splice(index, 1);
            localStorage.setItem("carrinho", JSON.stringify(carrinho));

            // Atualiza a tela
            carregarCarrinho();
            atualizarContadorCarrinho();

            // Alerta de sucesso rápido
            Swal.fire({
                title: 'Removido!',
                text: 'O lanche foi retirado do carrinho.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

function atualizarContadorCarrinho() {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const contador = document.getElementById("contadorCarrinho");

    if (contador) {
        contador.innerText = carrinho.length;
    }
}

carregarCarrinho();
atualizarContadorCarrinho();



function finalizaPedido() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Verifica se o carrinho está vazio
    if (carrinho.length === 0) {
        Swal.fire({
            title: 'Carrinho Vazio!',
            text: 'Adicione pelo menos um lanche antes de finalizar o pedido.',
            icon: 'warning',
            confirmButtonText: 'Entendi',
            confirmButtonColor: '#f39c12'
        });
        return;
    }

    // Se tiver itens, mostra a mensagem de sucesso
    Swal.fire({
        title: 'Pedido Confirmado!',
        text: '👨‍🍳 Sucesso! Seu pedido já foi enviado para a cozinha!',
        icon: 'success',
        confirmButtonText: 'Beleza!',
        confirmButtonColor: '#28a745'
    }).then(() => {
        // Limpa o carrinho e atualiza a tela depois que o cliente fechar o alerta
        localStorage.removeItem("carrinho");
        carregarCarrinho();
        atualizarContadorCarrinho();
    });
}