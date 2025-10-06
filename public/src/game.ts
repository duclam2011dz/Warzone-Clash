import { Player } from "./components/Player.js";
import { Bullet } from "./components/Bullet.js";
import { Camera } from "./components/Camera.js";
import { Map } from "./components/Map.js";
import { CanvasWrapper } from "./utils/CanvasWrapper.js";
import { Input } from "./utils/Input.js";

const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");
if (!ctx) throw new Error("Could not get 2D context from canvas");

const renderer = new CanvasWrapper(canvas, ctx);
const input = new Input(canvas);

const map = new Map(2000, 2000, 50);
const camera = new Camera(canvas, map);

const player = new Player(map.config.width / 2, map.config.height / 2);
const bullets: Bullet[] = [];

function update(): void {
    player.update(input, map);
    camera.update(player, canvas);

    const newBullet = player.shoot(input);
    if (newBullet) bullets.push(newBullet);

    bullets.forEach((b, i) => {
        b.update(map);
        if (!b.alive) bullets.splice(i, 1);
    });
}

function draw(): void {
    renderer.clear();
    map.draw(renderer, camera);
    player.draw(renderer, camera);
    bullets.forEach(b => b.draw(renderer, camera));
}

function gameLoop(): void {
    update();
    draw();
    input.resetFrameFlags();
    requestAnimationFrame(gameLoop);
}

gameLoop();
