import type { CameraView } from "../types/global.js";
import { Map } from "./Map.js";
import { Player } from "./Player.js";

export class Camera {
    view: CameraView;
    canvas: HTMLCanvasElement;
    map: Map;

    constructor(canvas: HTMLCanvasElement, map: Map) {
        this.view = {
            x: 0,
            y: 0,
            width: canvas.width,
            height: canvas.height,
        };
        this.canvas = canvas;
        this.map = map;
    }

    update(player: Player, canvas: HTMLCanvasElement): void {
        const { width, height } = this.map.config;
        this.view.x = Math.max(
            0,
            Math.min(width - canvas.width, player.position.x - canvas.width / 2)
        );
        this.view.y = Math.max(
            0,
            Math.min(height - canvas.height, player.position.y - canvas.height / 2)
        );
    }
}
