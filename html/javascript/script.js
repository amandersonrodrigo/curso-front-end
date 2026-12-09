// const botao = document.querySelector('.botao');

// function mostrar() {
//    const texto = document.querySelector('.texto'); 
//    texto.classList.toggle('ativar');
// }

// botao.addEventListener('click', mostrar);


// const larguraTela = window.innerWidth;

// function coordenadaMouse(event) {
//    const coordenadas = {
//       x: event.x,
//       y: event.y
//    };
//    console.log(coordenadas)
// }

// window.addEventListener('mousemove', coordenadaMouse);

// function scrolls() {
//    console.log(window.scrollY);
// }

// window.addEventListener('scroll', scrolls);

const div = document.querySelector('.container');

function propriedade(event) {
   div.style.top = event.y + 'px';
   div.style.left = event.x + 'px';
}

window.addEventListener('mousemove', propriedade);