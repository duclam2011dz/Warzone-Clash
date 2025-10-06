import type { BulletData, ShootInfo } from "../types/global.js";
import { CanvasWrapper } from "../utils/CanvasWrapper.js";
import { Camera } from "./Camera.js";
import { Map } from "./Map.js";

export class Bullet {
    data: BulletData;

    constructor(info: ShootInfo) {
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
        renderer.circle(position.x - camera.view.x, position.y - camera.view.y, radius, "#facc15");
    }

    get alive(): boolean {
        return this.data.alive;
    }
}
