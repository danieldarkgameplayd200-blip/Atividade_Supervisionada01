const produtos = [
  {
    nome: "AMD Ryzen 7 9800X3D",
    preco: 3999.9,
    descricao: "Processador gamer AM5 com 8 núcleos, 16 threads e tecnologia 3D V-Cache.",
    imagem: "imagens/amd-ryzen-7-9800x3d.jpg"
  },
  {
    nome: "MSI GeForce RTX 4080 SUPER",
    preco: 9899.9,
    descricao: "Placa de vídeo premium com 16GB GDDR6X, DLSS 3 e foco em jogos 4K.",
    imagem: "imagens/msi-rtx-4080-super.png"
  },
  {
    nome: "ROG Strix B650-A Gaming WiFi",
    preco: 2499.9,
    descricao: "Placa-mãe AM5 com DDR5, Wi-Fi 6E, PCIe 5.0 NVMe e visual ROG.",
    imagem: "imagens/asus-rog-b650-a.webp"
  },
  {
    nome: "Crucial Pro DDR5 64GB",
    preco: 1799.9,
    descricao: "Kit de memória DDR5 6400MT/s para setups avançados e multitarefas pesadas.",
    imagem: "imagens/crucial-pro-ddr5-64gb.png"
  },
  {
    nome: "Crucial T705 Gen5 NVMe 2TB",
    preco: 2699.9,
    descricao: "SSD PCIe 5.0 NVMe com dissipador, feito para carregamentos extremamente rápidos.",
    imagem: "imagens/crucial-t705-gen5.png"
  },
  {
    nome: "AMD Ryzen 5 7600",
    preco: 1299.9,
    descricao: "Processador AM5 com 6 núcleos, 12 threads e ótimo desempenho para jogos.",
    imagem: "imagens/amd-ryzen-5-7600.jpg"
  },
  {
    nome: "GeForce RTX 4060 Ti",
    preco: 3299.9,
    descricao: "Placa de vídeo para jogar em Full HD e Quad HD com boa qualidade gráfica.",
    imagem: "imagens/geforce-rtx-4060-ti.png"
  },
  {
    nome: "ASUS TUF Gaming B650M",
    preco: 1399.9,
    descricao: "Placa-mãe AM5 com suporte para memória DDR5 e SSD NVMe.",
    imagem: "imagens/asus-tuf-b650m-plus-wifi.png"
  },
  {
    nome: "Kingston Fury DDR5 32GB",
    preco: 899.9,
    descricao: "Memória RAM DDR5 para melhorar o desempenho em jogos e programas.",
    imagem: "imagens/kingston-fury-ddr5.jpg"
  },
  {
    nome: "SSD NVMe Kingston 1TB",
    preco: 599.9,
    descricao: "SSD rápido para instalar sistema, jogos e arquivos importantes.",
    imagem: "imagens/kingston-nv3-1tb.jpg"
  },
  {
    nome: "Gabinete Gamer Aquário RGB",
    preco: 699.9,
    descricao: "Gabinete com lateral de vidro, espaço interno e visual gamer.",
    imagem: "imagens/gabinete-midgard-rgb.png"
  },
  {
    nome: "ROG Swift OLED PG32UCDM",
    preco: 8999.9,
    descricao: "Monitor gamer OLED 32 polegadas, 4K, 240Hz e resposta de 0,03ms.",
    imagem: "imagens/asus-rog-swift-oled-pg32ucdm.webp"
  },
  {
    nome: "Fone Bluetooth Ghost Pro",
    preco: 2699.9,
    descricao: "Áudio premium sem fio para jogos, chamadas e uso diário.",
    imagem: "imagens/Fone Bluetooth.jpg"
  },
  {
    nome: "Kit Gabinete Gamer RGB",
    preco: 3499.9,
    descricao: "Gabinete completo para montar um setup potente e estiloso.",
    imagem: "imagens/Kit Gabinete.jpg"
  },
  {
    nome: "Monitor Gamer Full HD",
    preco: 1899.9,
    descricao: "Tela grande, imagem fluida e ideal para jogos e produtividade.",
    imagem: "imagens/Monitor1.jpg"
  },
  {
    nome: "Mouse Gamer Wireless",
    preco: 549.9,
    descricao: "Precisão alta, resposta rápida e visual moderno para o setup.",
    imagem: "imagens/Mouse1.jpg"
  },
  {
    nome: "Teclado Mecânico RGB",
    preco: 899.9,
    descricao: "Teclas mecânicas, iluminação RGB e acabamento gamer premium.",
    imagem: "imagens/Teclado1.jpg"
  },
  {
    nome: "Kit PC NZXT Player Three",
    preco: 24999.9,
    descricao: "PC gamer completo com Ryzen 7 9800X3D, RTX 5080, 64GB DDR5 e SSD 4TB.",
    imagem: "imagens/nzxt-player-three-kit.png"
  },
  {
    nome: "Kit PC Alienware Aurora",
    preco: 12999.9,
    descricao: "Desktop gamer Alienware com Intel Core Ultra, RTX, DDR5 e SSD NVMe.",
    imagem: "imagens/alienware-aurora-kit.png"
  }
];


const carrinho = [];


const listaProdutos = document.getElementById("lista-produtos");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");
const quantidadeItens = document.getElementById("quantidade-itens");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function exibirProdutos() {
  listaProdutos.innerHTML = "";

  const produtosExibidos = produtos.slice();

  produtosExibidos.forEach((produto, indice) => {
    const card = document.createElement("article");
    card.className = "produto-card";

    card.innerHTML = `
      <div class="produto-imagem">
        <img src="${produto.imagem}" alt="${produto.nome}">
      </div>
      <div class="produto-info">
        <h3>${produto.nome}</h3>
        <p class="descricao-produto">${produto.descricao}</p>
        <p class="preco">${formatarMoeda(produto.preco)}</p>
        <button class="botao-adicionar" onclick="adicionarProduto(${indice})">
          Adicionar
        </button>
      </div>
    `;

    listaProdutos.appendChild(card);
  });
}

function adicionarProduto(indice) {
  carrinho.push(produtos[indice]);

  atualizarCarrinho();
}

function removerProduto(indice) {
  carrinho.splice(indice, 1);

  atualizarCarrinho();
}

function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
  }

  carrinho.forEach((produto, indice) => {
    const item = document.createElement("article");
    item.className = "item-carrinho";

    item.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <div>
        <h3>${produto.nome}</h3>
        <p class="descricao-carrinho">${produto.descricao}</p>
        <p class="preco-carrinho">${formatarMoeda(produto.preco)}</p>
      </div>
      <button class="botao-remover" onclick="removerProduto(${indice})" aria-label="Remover ${produto.nome}">
        &times;
      </button>
    `;

    listaCarrinho.appendChild(item);
  });

  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0);

  totalCarrinho.textContent = formatarMoeda(total);

  quantidadeItens.textContent = `${carrinho.length} ${carrinho.length === 1 ? "item" : "itens"}`;
}

exibirProdutos();
atualizarCarrinho();
