import type { Vector2 } from "../types/global.js";
import { CanvasWrapper } from "../utils/CanvasWrapper.js";
import { Camera } from "./Camera.js";
import { Bullet } from "./Bullet.js";
import { Map } from "./Map.js";

/**
 * Enemy: đại diện cho player khác trong multiplayer
 */
export class Enemy {
    position: Vector2;
    angle: number;
    radius: number;
    bullets: Bullet[];

    constructor(x: number, y: number, angle = 0) {
        this.position = { x, y };
        this.angle = angle;
        this.radius = 20;
        this.bullets = [];
    }

    /**
     * Cập nhật vị trí + góc xoay từ dữ liệu server
     */
    sync(x: number, y: number, angle: number): void {
        this.position.x = x;
        this.position.y = y;
        this.angle = angle;
    }

    /**
     * Render enemy trên canvas — giống Player nhưng đổi màu
     */
    draw(renderer: CanvasWrapper, camera: Camera): void {
        renderer.save();
        renderer.translate(this.position.x - camera.view.x, this.position.y - camera.view.y);
        renderer.rotate(this.angle);

        // Thân chính (màu vàng)
        renderer.circle(0, 0, this.radius, "#eab308"); // Tailwind yellow-500
        // Nòng súng
        renderer.rect(0, -5, this.radius + 15, 10, "#000");

        renderer.restore();
    }

    // 🟡 Đồng bộ + render đạn riêng
    syncBullets(data: Array<{ x: number; y: number; angle: number; speed: number }>): void {
        this.bullets = data.map(b => Bullet.fromServer(b));
    }

    // ✅ Update đạn để bay liên tục
    update(map: Map): void {
        this.bullets.forEach((b, i) => {
            b.update(map);
            if (!b.alive) this.bullets.splice(i, 1);
        });
    }

    drawBullets(renderer: CanvasWrapper, camera: Camera): void {
        this.bullets.forEach(b => b.draw(renderer, camera));
    }
}
