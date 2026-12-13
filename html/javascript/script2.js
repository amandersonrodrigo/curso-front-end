const botao = document.querySelector('.btn');
const div = document.querySelector('.div');
let numero = Number(div.innerHTML);


function somar() {
   let total = numero ++;
   if(total < 10) {
      div.innerHTML = total
      console.log(total);
   } else {
      console.log('O número é maior ou igual 10');
   }
}

if(botao) {
   botao.addEventListener('click', somar);
} else {
   console.log('O elemento nao existe no body');
}





 
