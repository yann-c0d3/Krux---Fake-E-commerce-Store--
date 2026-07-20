//Parte 1: Consumindo API e mostrando produtos
const URL_product = "https://dummyjson.com/products";
let productsList = [];
const container = document.querySelector("section.cards-section");
async function findProducts() {
    try {
        const resp = await fetch(URL_product);
        const dados = await resp.json();
        productsList = dados.products;
        RenderizingProducts(productsList);

    } catch (error) {
        console.log(error);
    }

}
findProducts();

function RenderizingProducts(produtos) {

    
    container.innerHTML = "";

    produtos.forEach((produto) => {
        cardHTML = `
                 <div class="card-item" data-category="${produto.category}">
                <div class="img-container">
                    <img class="img-item" name="img" src="${produto.thumbnail}" />
                    <p id="price">R$${produto.price}</p>
                    <button data-id="${produto.id}">
                        <i class="fa-solid fa-cart-arrow-down"></i>
                        <p>Adicionar</p>
                    </button>
                </div>
                <div class="descriptionArea">
                    <div class="h2area">
                        <h2>${produto.title}</h2>
                    </div>
                    <div class="text-area">
                        <p>${produto.description}</p>
                    </div>
                </div>
            </div>`
            container.innerHTML += cardHTML;
    });

    const addButtons = document.querySelectorAll(".card-item button");
    addButtons.forEach((botao) => {
        botao.addEventListener('click', (evento) => {
            // 1. Pega o ID direto do botão que foi clicado
            // O target.closest garante que vai pegar o ID mesmo se clicar no ícone ou no texto
            const idClicado = evento.currentTarget.getAttribute('data-id');
             
            // 2. Procura dentro do array "produtos" (o que veio por parâmetro na função) 
            // apenas o objeto que tem esse ID
            const produtoEspecifico = produtos.find(p => p.id == idClicado); 
            
            // 3. Agora sim, envia APENAS o produto correto!
            if (produtoEspecifico) {
                addItemstoCart(produtoEspecifico);
            }
        });
    });
};

//Parte 2: Configurando a barra de pesquisa
const searchBar = document.getElementById("searchBar");
searchBar.addEventListener("change", searchProducts);

function searchProducts() {
    const pesquisa = searchBar.value.toLowerCase();
    const produtosFiltrados = productsList.filter((produto) => {
        return produto.title.toLowerCase().includes(pesquisa);
    });

    if (produtosFiltrados.length === 0) {
        container.innerHTML = "<div class='error-msg'><h2>Desculpe!</h2><p>Nenhum produto encontrado.</p></div>";
        return container.innerHTML;
    } else {
        RenderizingProducts(produtosFiltrados);
    }
}


// Parte 3: Configurando checkboxes...
const checkboxes = document.querySelectorAll('input#checkbox');
checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', filtrarProdutosByCheckbox);
});

function filtrarProdutosByCheckbox() {
    const checkboxesMarcados = Array.from(checkboxes).filter((checkbox) => checkbox.checked);
    const categoriasSelecionadas = checkboxesMarcados.map((checkbox) => checkbox.value);
    if (checkboxesMarcados.length === 0) {
        RenderizingProducts(productsList);
    }

    RenderizingProducts(productsList.filter((produto) => categoriasSelecionadas.includes(produto.category)));
}

// Parte 4: Configurando o botão de preço
const pricesFilters = document.querySelectorAll("div.price-filter-item");
pricesFilters.forEach((priceFilter) => FilterByPrice(priceFilter));

function FilterByPrice(priceFilter) {
    priceFilterArray = Array.from(pricesFilters);
    priceFilterArray.forEach((priceFilter) => {
        priceFilter.addEventListener("click", () => {
            RenderizingProducts(productsList.filter((produto) => {
                if (priceFilter.id === "lower50") {
                    return produto.price < 50;
                } else if (priceFilter.id === "lower100") {
                    return produto.price < 100;
                } else if (priceFilter.id === "lower200") {
                    return produto.price < 200;
                } else if (priceFilter.id === "lower1000") {
                    return produto.price < 1000;
                } else if (priceFilter.id === "lower3000") {
                    return produto.price < 3000;
                } else {
                    container.innerHTML = "<div class='error-msg'><h2>Desculpe!</h2><p>Não conseguimos mostrar produtos nessa faixa de preço.</p></div>";
                }
            }));
        });
    });
}

FilterByPrice();

// Parte 5: Configurando carrinho
const cart = document.querySelector("i#shop-icon");
const cartModal = document.querySelector("section.cart-modal");
cart.addEventListener("click", () => {
    cartModal.classList.add("show");
})
function openCart() {
    cartModal.classList.add("show");
}
let carrinho = [];
function addItemstoCart(produto) {
    const cartItemsContainer = document.querySelector(".cart-items");
    cartItemsContainer.innerHTML = "";
    carrinho.push(produto);
    carrinho.forEach((produto) => {     
       cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${produto.thumbnail}">
                <div class="item-details">
                    <h3>${produto.title}</h3>
                    <p>R$${produto.price}</p>
                </div>
                <button class="remove-item">Remover</button>
            </div>`
    
    });
    openCart();

    const btnRemove = document.querySelectorAll("button.remove-item");
    btnRemove.forEach((button) => {
        button.addEventListener("click", () => {
            const itemToRemove = button.closest(".cart-item");
            const itemIndex = Array.from(cartItemsContainer.children).indexOf(itemToRemove);
            carrinho.splice(itemIndex, 1);
            itemToRemove.remove();
        })
    })
}
// Botão de fechar carrinho:
const closeBtn = document.querySelector("i#close-cart");
closeBtn.addEventListener("click", () => {
    cartModal.classList.remove("show");
})