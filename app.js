const API_URL = "https://fakestoreapi.com/products";
const container = document.getElementById("produtos-container");
const loading = document.getElementById("loading");
const erro = document.getElementById("erro");

async function carregarProdutos() {
  try {
    // Mostra mensagem de carregamento
    loading.style.display = "block";
    erro.textContent = "";

    const resposta = await fetch(API_URL);

    // Trata erros HTTP
    if (!resposta.ok) {
      throw new Error(`Erro ao buscar produtos: ${resposta.status}`);
    }

    const produtos = await resposta.json();
    renderizarProdutos(produtos);
  } catch (e) {
    console.error(e);
    erro.textContent = "Não foi possível carregar os produtos. Tente novamente mais tarde.";
  } finally {
    loading.style.display = "none";
  }
}

function renderizarProdutos(produtos) {
  container.innerHTML = ""; // Limpa o container

  produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = produto.image;
    img.alt = produto.title;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.title;

    const preco = document.createElement("p");
    preco.classList.add("preco");
    preco.textContent = `R$ ${produto.price.toFixed(2)}`;

    const categoria = document.createElement("p");
    categoria.classList.add("categoria");
    categoria.textContent = produto.category;

    card.append(img, titulo, preco, categoria);
    container.appendChild(card);
  });
}

// Inicializa a aplicação
carregarProdutos();
