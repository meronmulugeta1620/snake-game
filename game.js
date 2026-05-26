const board = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("score");

const boardSize = 400;
const blockSize = 20;

let snake = [{ x: 0, y: 0 }];
let direction = "RIGHT";
let food = { x: 0, y: 0 };
let score = 0;
let speed = 200; // milliseconds

// ------------------- Initialize Game -------------------
function startGame() {
    createFood();
    document.addEventListener("keydown", changeDirection);
    gameLoop();
}

// ------------------- Create Food -------------------
function createFood() {
    food.x = Math.floor(Math.random() * (boardSize / blockSize)) * blockSize;
    food.y = Math.floor(Math.random() * (boardSize / blockSize)) * blockSize;
}

// ------------------- Draw Snake and Food -------------------
function draw() {
    board.innerHTML = "";

    // Draw snake
    snake.forEach(segment => {
        const div = document.createElement("div");
        div.style.left = segment.x + "px";
        div.style.top = segment.y + "px";
        div.classList.add("snake");
        board.appendChild(div);
    });

    // Draw food
    const foodDiv = document.createElement("div");
    foodDiv.style.left = food.x + "px";
    foodDiv.style.top = food.y + "px";
    foodDiv.classList.add("food");
    board.appendChild(foodDiv);
}

// ------------------- Move Snake -------------------
function moveSnake() {
    let head = { ...snake[0] };

    if (direction === "RIGHT") head.x += blockSize;
    if (direction === "LEFT") head.x -= blockSize;
    if (direction === "UP") head.y -= blockSize;
    if (direction === "DOWN") head.y += blockSize;

    snake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score += 1;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop(); // remove tail if no food eaten
    }
}

// ------------------- Check Collisions -------------------
function checkCollision() {
    const head = snake[0];

    // Wall collision
    if (head.x < 0 || head.x >= boardSize || head.y < 0 || head.y >= boardSize) {
        return true;
    }

    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) return true;
    }

    return false;
}

// ------------------- Change Direction -------------------
function changeDirection(event) {
    const key = event.key;

    if (key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

// ------------------- Game Loop -------------------
function gameLoop() {
    if (checkCollision()) {
        alert("Game Over! Your score: " + score);
        snake = [{ x: 0, y: 0 }];
        direction = "RIGHT";
        score = 0;
        scoreDisplay.textContent = score;
        createFood();
    }

    moveSnake();
    draw();
    setTimeout(gameLoop, speed);
}

// ------------------- Start -------------------
startGame();