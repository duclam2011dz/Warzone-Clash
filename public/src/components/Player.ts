import type { Vector2, ShootInfo } from "../types/global.js";
import { Bullet } from "./Bullet.js";
import { Input } from "../utils/Input.js";
import { Map } from "./Map.js";
import { CanvasWrapper } from "../utils/CanvasWrapper.js";
import { Camera } from "./Camera.js";

export class Player {
    position: Vector2;
    radius: number;
    speed: number;
    angle: number;
    lastShotTime: number;

    constructor(x: number, y: number) {
        this.position = { x, y };
        this.radius = 20;
        this.speed = 4;
        this.angle = 0;
        this.lastShotTime = 0;
    }

    update(input: Input, map: Map): void {
        const { position } = this;
        if (input.keys["w"] && position.y - this.radius > 0) position.y -= this.speed;
        if (input.keys["s"] && position.y + this.radius < map.config.height)
            position.y += this.speed;
        if (input.keys["a"] && position.x - this.radius > 0) position.x -= this.speed;
        if (input.keys["d"] && position.x + this.radius < map.config.width)
            position.x += this.speed;

        this.angle = Math.atan2(input.mouseY - input.centerY, input.mouseX - input.centerX);
    }

    shoot(input: Input): Bullet | null {
        const now = performance.now();
        const fireDelay = 500; // 0.5s
        if (input.mouseClickedOnce && now - this.lastShotTime >= fireDelay) {
            this.lastShotTime = now;

            const origin: Vector2 = {
                x: this.position.x + Math.cos(this.angle) * this.radius,
                y: this.position.y + Math.sin(this.angle) * this.radius,
            };

            const shootInfo: ShootInfo = {
                angle: this.angle,
                origin,
                speed: 8,
                timestamp: now,
            };

            return new Bullet(shootInfo);
        }
        return null;
    }

    draw(renderer: CanvasWrapper, camera: Camera): void {
        renderer.save();
        renderer.translate(this.position.x - camera.view.x, this.position.y - camera.view.y);
        renderer.rotate(this.angle);

        renderer.circle(0, 0, this.radius, "#22c55e");
        renderer.rect(0, -5, this.radius + 15, 10, "#000");

        renderer.restore();
    }
}
