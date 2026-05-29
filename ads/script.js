// ==========================================
//   CONCESSIONÁRIA DIGITAL — script.js
//   Atividade JS 4 — Classes, Objetos e Eventos
// ==========================================


// ===================================================
// PASSO 1: CLASSE CARRO
// A classe é o "molde" para fabricar qualquer carro.
// ===================================================

class Carro {

    // O constructor é executado automaticamente quando
    // usamos "new Carro(...)". Ele recebe os dados e salva
    // dentro do objeto usando "this".
    constructor(marca, modelo, ano) {
        this.marca = marca;   // this.marca = a marca deste carro específico
        this.modelo = modelo;  // this.modelo = o modelo deste carro específico
        this.ano = ano;     // this.ano = o ano deste carro específico
    }

    // Método buzinar() — usa "this" para pegar o modelo do carro
    buzinar() {
        alert(`📢 Beep beep! Sou o ${this.modelo}! FOOOOM! 🚗💨`);
    }

    // Método extra: retorna uma descrição completa do carro
    descricao() {
        return `${this.marca} ${this.modelo} (${this.ano})`;
    }

}


// ===================================================
// PASSO 2: FUNÇÃO atualizarPreview()
// Chamada pelo evento onkeyup do campo "Marca".
// Atualiza o texto de preview enquanto o usuário digita.
// ===================================================

function atualizarPreview() {

    // Pega o valor atual do campo "marca"
    const marca = document.getElementById('marca').value;

    // Pega o elemento onde o preview é exibido
    const textoPreview = document.getElementById('textoPreview');

    // Se o campo estiver vazio, mostra mensagem padrão
    if (marca === '') {
        textoPreview.textContent = 'Digite a marca para visualizar...';
    } else {
        // Atualiza o texto do preview com o que foi digitado
        textoPreview.textContent = marca;
    }

}


// ===================================================
// PASSO 3: FUNÇÃO fabricarCarro()
// Chamada pelo clique no botão "Fabricar Carro".
// Coleta os dados, cria um objeto Carro e exibe no pátio.
// ===================================================

function fabricarCarro() {

    // --- 3.1: Coleta os valores dos inputs ---
    const marca = document.getElementById('marca').value.trim();
    const modelo = document.getElementById('modelo').value.trim();
    const ano = Number(document.getElementById('ano').value); // converte para número

    // --- 3.2: Validação básica (não deixa campo vazio) ---
    if (marca === '' || modelo === '' || !ano) {
        alert('⚠️ Preencha todos os campos antes de fabricar!');
        return; // para a função aqui se tiver campo vazio
    }

    // --- 3.3: Instancia (cria) um novo objeto da Classe Carro ---
    // A palavra "new" usa o molde (class Carro) para fabricar um objeto real
    const novoCarro = new Carro(marca, modelo, ano);

    // --- 3.4: Adiciona o carro visualmente ao pátio ---
    adicionarCarroNoPatio(novoCarro);

    // --- 3.5: Limpa os campos após fabricar ---
    document.getElementById('marca').value = '';
    document.getElementById('modelo').value = '';
    document.getElementById('ano').value = '';
    document.getElementById('textoPreview').textContent = 'Digite a marca para visualizar...';

}


// ===================================================
// PASSO 4: FUNÇÃO adicionarCarroNoPatio()
// Cria um cartão HTML para o carro e adiciona no pátio.
// ===================================================

function adicionarCarroNoPatio(carro) {

    // Pega a div#patio que está no HTML
    const patio = document.getElementById('patio');

    // Cria um novo elemento <div> para o cartão do carro
    const card = document.createElement('div');
    card.classList.add('carro-card');

    // Preenche o conteúdo HTML do cartão
    // (usamos carro.marca, carro.modelo, carro.ano — propriedades do objeto)
    card.innerHTML = `
    <span class="icone">🚗</span>
    <div class="info-marca">${carro.marca}</div>
    <div class="info-modelo">${carro.modelo}</div>
    <div class="info-ano">${carro.ano}</div>
    <div class="dica">👆 Clique para buzinar</div>
  `;

    // --- EVENTO DE CLIQUE ---
    // Ao clicar no cartão, executa o método buzinar() do objeto carro
    card.addEventListener('click', function () {
        carro.buzinar(); // chama o método da instância específica
    });

    // --- DESAFIO EXTRA: onmouseover e onmouseout ---
    // Ao passar o mouse: muda a cor (adiciona classe CSS)
    card.addEventListener('mouseover', function () {
        card.classList.add('inspecao');
    });

    // Ao tirar o mouse: volta ao visual original (remove a classe)
    card.addEventListener('mouseout', function () {
        card.classList.remove('inspecao');
    });

    // Adiciona o cartão dentro do pátio (no HTML)
    patio.appendChild(card);

}