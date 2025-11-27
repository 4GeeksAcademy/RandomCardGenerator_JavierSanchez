
const symbol = ['\u2666', '\u2665', '\u2660', '\u2663']; // diams, hearts, spades, clubs
let color = "";

// Generate a random suit for the card
function randomSuit() {
  let random = Math.floor(Math.random() * 4);

  color = random < 2 ? "red" : "black";

  let textUp = document.getElementById("symbolUp");
  let textDown = document.getElementById("symbolDown");
  textUp.textContent = symbol[random];
  textDown.textContent = symbol[random];
  textUp.style.color = color;
  textDown.style.color = color;
}

// Generate a random number for the card or A, J, Q, K
function randomNumber() {
  let random = Math.floor(Math.random() * 14);
  let pick = "";

  switch(random){
    case 0: pick = "A"; break;
    case 11: pick = "J"; break;
    case 12: pick = "Q"; break;
    case 13: pick = "K"; break;
    default: pick = String(random); break;
  }

  let text = document.getElementById("number");
  text.textContent = pick;
  text.style.color = color;
}

// Init execution
randomSuit();
randomNumber();

