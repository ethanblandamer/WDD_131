// set up game screen
const character = {
    image: new Image(),
    x: 10,
    y: 450,
    velocityY: 0
}

let gravity = 0.3;

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;


let context = canvas.getContext("2d");

character.image.src = "bubble_bob.jpg";
character.image.onload = function() {
    
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

// create game loop
setInterval(update, 30);

function update() {
    context.clearRect(0, 0, 800, 500);
    character.velocityY += gravity;
    character.y = Math.min(character.y + character.velocityY, 450);
    context.drawImage(character.image, character.x, character.y, 50, 50);
    
}

// helper functions
    // button presses
    // collisions

    document.addEventListener("keydown", (e) =>{
        if (e.code == "Space") {
            character.velocityY = -10;
        }
    })