import { Player } from "./components/Player.js";
import { Enemy } from "./components/Enemy.js";
import { Bullet } from "./components/Bullet.js";
import { Camera } from "./components/Camera.js";
import { Map } from "./components/Map.js";
import { CanvasWrapper } from "./utils/CanvasWrapper.js";
import { Input } from "./utils/Input.js";
import { WSClient } from "./network/wsClient.js";

const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const context = canvas.getContext("2d");
if (!(context instanceof CanvasRenderingContext2D)) {
    throw new Error("Could not get 2D context from canvas");
}
const ctx = context;

const renderer = new CanvasWrapper(canvas, ctx);
const input = new Input(canvas);

const map = new Map(2000, 2000, 50);
const camera = new Camera(canvas, map);

const player = new Player(map.config.width / 2, map.config.height / 2);
const enemies = new window.Map<string, Enemy>();
const bullets: Bullet[] = [];

// === Khởi tạo WebSocket client ===
const ws = new WSClient("ws://localhost:3000");
ws.connect();

// Khi có player khác bắn
ws.onPlayerShoot(data => {
    const enemy = enemies.get(data.id);
    if (enemy) {
        const bullet = Bullet.fromServer(data);
        enemy.bullets.push(bullet);
    }
});

ws.onPlayerJoin(p => {
    // tạo Enemy mới khi có player join
    enemies.set(p.id, new Enemy(p.x, p.y, p.angle));
});

ws.onPlayerLeave(id => {
    // xóa enemy khi player disconnect
    enemies.delete(id);
});

ws.onStateUpdate(players => {
    // cập nhật vị trí tất cả enemy theo state từ server (20 tick/s)
    players.forEach(p => {
        const e = enemies.get(p.id);
        if (e) e.sync(p.x, p.y, p.angle);
    });
});

function update(): void {
    player.update(input, map);
    camera.update(player, canvas);

    // Gửi vị trí và góc xoay player lên server
    ws.sendUpdate(player.position.x, player.position.y, player.angle);

    // Nhận và đồng bộ danh sách player khác
    const others = ws.getOtherPlayers();
    for (const p of others) {
        let enemy = enemies.get(p.id);
        if (!enemy) {
            enemy = new Enemy(p.x, p.y, p.angle);
            enemies.set(p.id, enemy);
        } else {
            enemy.sync(p.x, p.y, p.angle);
        }

        // ✅ update đạn của enemy mỗi frame
        enemy.update(map);
    }

    // Bắn đạn
    const newBullet = player.shoot(input);
    if (newBullet) {
        bullets.push(newBullet);
        ws.sendShoot(newBullet.data.position.x, newBullet.data.position.y, player.angle, 8);
    }

    bullets.forEach((b, i) => {
        b.update(map);
        if (!b.alive) bullets.splice(i, 1);
    });
}

function draw(): void {
    renderer.clear();
    map.draw(renderer, camera);

    // Vẽ local player
    player.draw(renderer, camera);

    // Vẽ enemy (player khác)
    enemies.forEach((enemy: Enemy) => {
        enemy.draw(renderer, camera);
        // Vẽ đạn của enemy
        enemy.drawBullets(renderer, camera);
    });

    // Vẽ đạn
    bullets.forEach(b => b.draw(renderer, camera));
}

function gameLoop(): void {
    update();
    draw();
    input.resetFrameFlags();
    requestAnimationFrame(gameLoop);
}

gameLoop();
