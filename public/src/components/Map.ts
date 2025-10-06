import type { MapConfig } from "../types/global.js";
import { CanvasWrapper } from "../utils/CanvasWrapper.js";
import { Camera } from "./Camera.js";

export class Map {
    config: MapConfig;

    constructor(width: number, height: number, gridSize: number) {
        this.config = { width, height, gridSize };
    }

    draw(renderer: CanvasWrapper, camera: Camera): void {
        const { gridSize } = this.config;
        const ctxWidth = renderer.canvas.width;
        const ctxHeight = renderer.canvas.height;

        renderer.setStroke("#333");

        for (let x = -camera.view.x % gridSize; x < ctxWidth; x += gridSize) {
            renderer.line(x, 0, x, ctxHeight);
        }

        for (let y = -camera.view.y % gridSize; y < ctxHeight; y += gridSize) {
            renderer.line(0, y, ctxWidth, y);
        }
    }
}
