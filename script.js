const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");

let score = 0;
let stars = [];
let gameRunning = false;
let fps = 60;

// Obiect Jucător
class Player {
    constructor() {
        this.x = canvas.width / 2;
        this.y = canvas.height - 50;
        this.width = 60;
        this.height = 20;
        this.color = "cyan";
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move(event) {
        this.x = event.offsetX - this.width / 2;
    }
}

// Obiect Stea
class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = 0;
        this.size = 30;
        this.speed = 2 + Math.random() * 3;
        this.image = new Image();
        this.image.src = "star.png";
        this.rotation = 0;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(this.image, -this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();
    }

    update() {
        this.y += this.speed;
        this.rotation += 0.05;
    }
}

const player = new Player();

canvas.addEventListener("mousemove", (e) => player.move(e));

function createStar() {
    stars.push(new Star());
}

// setInterval pentru generare obiecte
setInterval(createStar, 1000);

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    player.draw();

    stars.forEach((star, index) => {
        star.update();
        star.draw();

        // Coliziune
        if (star.y > player.y &&
            star.x > player.x &&
            star.x < player.x + player.width) {

            stars.splice(index, 1);
            score++;
            scoreElement.textContent = score;
        }

        // Stea pierdută
        if (star.y > canvas.height) {
            stars.splice(index, 1);
        }
    });
}

function gameLoop() {
    if (!gameRunning) return;

    update();

    setTimeout(() => {
        requestAnimationFrame(gameLoop);
    }, 1000 / fps);
}

function startGame() {
    score = 0;
    stars = [];
    gameRunning = true;
    gameLoop();
}