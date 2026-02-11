class Carro {
  constructor(id, titulo, marca, modelo, ano, preco, km, cor, combustivel, descricao, imagem) {
    this.id = id;
    this.titulo = titulo;
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    this.preco = preco;
    this.km = km;
    this.cor = cor;
    this.combustivel = combustivel;
    this.descricao = descricao;
    this.imagem = imagem;
  }
}

// Array para guardar carros
const carros = [];

// Função para buscar e processar dados do Google Sheets
function carregarCarros(sheetURL) {
  fetch(sheetURL)
    .then(res => res.text())
    .then(data => {
      const linhas = data.split("\n").slice(1); // Remove cabeçalho
      linhas.forEach(linha => {
        if (!linha.trim()) return;
        const colunas = linha.split(",");

        // Criar novo objeto Carro
        const carro = new Carro(
          colunas[0], // id
          colunas[1], // titulo
          colunas[2], // marca
          colunas[3], // modelo
          colunas[4], // ano
          colunas[5], // preco
          colunas[6], // km
          colunas[7], // cor
          colunas[8], // combustivel
          colunas[9], // descricao
          colunas[10] // imagem
        );

        carros.push(carro);
      });

      // Exemplo: mostrar carro com id = 1
      mostrarCarroPorId("1");
    })
    .catch(err => console.error("Erro ao carregar carros:", err));
}

// Função para mostrar um carro pelo id na página
function mostrarCarroPorId(id) {
  const carro = carros.find(c => c.id === id);
  const container = document.querySelector(".lista-carros");
  container.innerHTML = "";

  if (!carro) {
    container.innerHTML = "<p>Carro não encontrado</p>";
    return;
  }

  const card = document.createElement("div");
  card.classList.add("carro-card");
  card.innerHTML = `
    <h3>${carro.titulo}</h3>
    <img src="${carro.imagem}" alt="${carro.marca} ${carro.modelo}" style="width:100%; height:auto; border-radius: 8px;" />
    <p><strong>Marca:</strong> ${carro.marca}</p>
    <p><strong>Modelo:</strong> ${carro.modelo}</p>
    <p><strong>Ano:</strong> ${carro.ano}</p>
    <p><strong>Preço:</strong> ${carro.preco} €</p>
    <p><strong>Km:</strong> ${carro.km} km</p>
    <p><strong>Cor:</strong> ${carro.cor}</p>
    <p><strong>Combustível:</strong> ${carro.combustivel}</p>
    <p>${carro.descricao}</p>
  `;

  container.appendChild(card);
}

// Exemplo de uso: chama carregarCarros com o link do Google Sheets
const linkGoogleSheetsCSV = https://docs.google.com/spreadsheets/d/e/2PACX-1vTIh1LUbj10QAweK0SppgshhzaeNCTMd-9X3_qrgB6m_nW3o67rgjOoDOTbq-d__Jgd2s3oOd1585OP/pub?gid=0&single=true&output=csv;
carregarCarros(linkGoogleSheetsCSV);
const carrosParaMostrar = ["1","2","3"];