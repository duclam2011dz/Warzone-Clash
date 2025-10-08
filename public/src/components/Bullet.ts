import type { BulletData, ShootInfo } from "../types/global.js";
import { CanvasWrapper } from "../utils/CanvasWrapper.js";
import { Camera } from "./Camera.js";
import { Map } from "./Map.js";

export class Bullet {
    data: BulletData;
    ownerId: string | null;
    color: string;

    constructor(info: ShootInfo, ownerId: string | null = null, color = "#facc15") {
        const velocity = {
            x: Math.cos(info.angle) * info.speed,
            y: Math.sin(info.angle) * info.speed,
        };

        this.data = {
            position: { ...info.origin },
            velocity,
            radius: 5,
            alive: true,
        };

        this.ownerId = ownerId;
        this.color = color;
    }

    update(map: Map): void {
        const { position, velocity } = this.data;
        position.x += velocity.x;
        position.y += velocity.y;

        if (
            position.x < 0 ||
            position.x > map.config.width ||
            position.y < 0 ||
            position.y > map.config.height
        ) {
            this.data.alive = false;
        }
    }

    draw(renderer: CanvasWrapper, camera: Camera): void {
        const { position, radius } = this.data;
        renderer.circle(position.x - camera.view.x, position.y - camera.view.y, radius, this.color);
    }

    get alive(): boolean {
        return this.data.alive;
    }

    // 💡 Enemy sync bullet từ server (ví dụ: khi nhận event 'shoot' từ người chơi khác)
    static fromServer(data: { x: number; y: number; angle: number; speed: number }): Bullet {
        const shootInfo: ShootInfo = {
            angle: data.angle,
            origin: { x: data.x, y: data.y },
            speed: data.speed,
            timestamp: performance.now(),
        };
        return new Bullet(shootInfo, null, "#fde047"); // enemy bullet: vàng nhạt
    }
}
