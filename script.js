const container = document.getElementById('bgContainer');

// Definimos "faixas" horizontais para que eles não se sobreponham
// Dividimos a tela em 10 colunas possíveis
let lastColumn = -1;

function createSquare() {
    const square = document.createElement('div');
    square.classList.add('square');

    // 1. Tamanho do quadrado
    const sizeValue = Math.random() * 30 + 40; // Entre 40px e 70px
    const size = sizeValue + 'px';

    // 2. Lógica para evitar sobreposição horizontal
    // Escolhemos uma coluna de 0 a 9, garantindo que não seja a mesma da anterior
    let column;
    do {
        column = Math.floor(Math.random() * 10);
    } while (column === lastColumn);
    lastColumn = column;

    const posX = (column * 10) + (Math.random() * 5) + '%'; // Espaçamento por porcentagem

    // 3. Velocidade mais lenta para dar espaço
    const duration = Math.random() * 5 + 10 + 's'; 

    square.style.width = size;
    square.style.height = size;
    square.style.left = posX;
    square.style.animationDuration = duration;

    container.appendChild(square);

    setTimeout(() => {
        square.remove();
    }, parseFloat(duration) * 1000);
}

// AUMENTADO: Cria um quadrado apenas a cada 1500ms (1.5 segundos)
// Isso reduz drasticamente a quantidade na tela ao mesmo tempo
setInterval(createSquare, 900);