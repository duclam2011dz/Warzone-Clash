import type { InputState, KeyMap } from "../types/global.js";

export class Input implements InputState {
    keys: KeyMap = {};
    mouseX = 0;
    mouseY = 0;
    centerX: number;
    centerY: number;
    shooting = false;
    mouseClickedOnce = false;

    constructor(canvas: HTMLCanvasElement) {
        this.centerX = canvas.width / 2;
        this.centerY = canvas.height / 2;

        window.addEventListener("keydown", e => (this.keys[e.key.toLowerCase()] = true));
        window.addEventListener("keyup", e => (this.keys[e.key.toLowerCase()] = false));

        window.addEventListener("mousemove", e => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        window.addEventListener("mousedown", e => {
            if (e.button === 0) {
                this.shooting = true;
                this.mouseClickedOnce = true;
            }
        });

        window.addEventListener("mouseup", e => {
            if (e.button === 0) this.shooting = false;
        });
    }

    /** Reset các flag chỉ dùng 1 frame */
    resetFrameFlags(): void {
        this.mouseClickedOnce = false;
    }
}
