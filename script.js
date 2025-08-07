
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const tileSize = 32;
const player = {
    x: 5,
    y: 5,
    sprite: new Image()
};

player.sprite.src = "https://i.imgur.com/6XgKxKd.png"; // Sprite do personagem

const map = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1]
];

function drawMap() {
    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] === 1) {
                ctx.fillStyle = "#228B22"; // parede
            } else {
                ctx.fillStyle = "#70c070"; // grama
            }
            ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
        }
    }
}

function drawPlayer() {
    ctx.drawImage(player.sprite, player.x * tileSize, player.y * tileSize, tileSize, tileSize);
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    drawPlayer();
    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", (e) => {
    let newX = player.x;
    let newY = player.y;

    if (e.key === "ArrowUp") newY--;
    else if (e.key === "ArrowDown") newY++;
    else if (e.key === "ArrowLeft") newX--;
    else if (e.key === "ArrowRight") newX++;

    if (map[newY] && map[newY][newX] === 0) {
        player.x = newX;
        player.y = newY;
    }
});

gameLoop();
