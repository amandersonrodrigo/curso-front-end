const ativar = document.querySelector('.ativar');

function ativarAoClick(event) {
   console.log(event.x);
}

ativar.addEventListener('click', ativarAoClick); 
