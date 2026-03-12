const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");
const scoreDisplay = document.getElementById("score");

let basketX = 200;
let score = 0;

document.addEventListener("keydown",(e)=>{

if(e.key === "ArrowLeft"){
basketX -= 30;
}

if(e.key === "ArrowRight"){
basketX += 30;
}

if(basketX < 0) basketX = 0;
if(basketX > 400) basketX = 400;

basket.style.left = basketX + "px";

});

function createApple(){

const apple = document.createElement("div");
apple.classList.add("apple");

let x = Math.random()*460;
let y = 0;

apple.style.left = x + "px";
apple.style.top = y + "px";

gameArea.appendChild(apple);

function fall(){

y += 4;
apple.style.top = y + "px";

let appleRect = apple.getBoundingClientRect();
let basketRect = basket.getBoundingClientRect();

if(
appleRect.bottom > basketRect.top &&
appleRect.left < basketRect.right &&
appleRect.right > basketRect.left
){
score++;
scoreDisplay.innerText = score;
apple.remove();
return;
}

if(y > 600){
apple.remove();
return;
}

requestAnimationFrame(fall);

}

fall();

}

setInterval(createApple,1000);