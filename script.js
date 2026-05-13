// script.js

function mudarCor(){
  const cores = ["red", "blue", "green", "purple", "orange", "pink"];

  document.body.style.backgroundColor =
    cores[Math.floor(Math.random() * cores.length)];

  alert("PROMOÇÃO IMPERDÍVEL!!!!");
}

setInterval(() => {
  document.title = "🐶 PETSHOP MALUCO 🐱";
}, 500);