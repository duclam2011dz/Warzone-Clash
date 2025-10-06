// global.d.ts
// Dùng để khai báo các type dùng chung trong toàn bộ project "Warzone Clash"

// =======================
// 🧩 Entity & Game Types
// =======================

/**
 * Toạ độ 2D trong game.
 */
export type Vector2 = {
    x: number;
    y: number;
};

/**
 * Dữ liệu cơ bản cho mọi entity (player, bullet, enemy, v.v)
 */
export type EntityBase = {
    position: Vector2;
    radius: number;
};

/**
 * Trạng thái game (dành cho quản lý scene hoặc gameplay sau này)
 */
export type GameState = "menu" | "playing" | "paused" | "gameover";

// =======================
// ⚙️ Map & Camera Types
// =======================

/**
 * Cấu hình của bản đồ (Map)
 */
export type MapConfig = {
    width: number;
    height: number;
    gridSize: number;
};

/**
 * Toạ độ camera và kích thước viewport
 */
export type CameraView = {
    x: number;
    y: number;
    width: number;
    height: number;
};

// =======================
// 🖱️ Input Types
// =======================

/**
 * Trạng thái phím bấm
 */
export type KeyMap = Record<string, boolean>;

/**
 * Trạng thái input tổng hợp từ bàn phím + chuột
 */
export type InputState = {
    keys: KeyMap;
    mouseX: number;
    mouseY: number;
    centerX: number;
    centerY: number;
    shooting: boolean;
    mouseClickedOnce: boolean;
};

// =======================
// 🎯 Player & Bullet Types
// =======================

/**
 * Thông tin bắn đạn
 */
export type ShootInfo = {
    angle: number;
    origin: Vector2;
    speed: number;
    timestamp: number;
};

/**
 * Dữ liệu cho bullet (viên đạn)
 */
export type BulletData = {
    position: Vector2;
    velocity: Vector2;
    radius: number;
    alive: boolean;
};

// =======================
// 🖥️ Canvas Wrapper Types
// =======================

/**
 * Wrapper cho Canvas và Context
 */
export type CanvasContext = {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
};

/**
 * Kiểu function dùng cho các phương thức vẽ đơn giản
 */
export type DrawFn = (x: number, y: number, ...rest: number[]) => void;

// =======================
// 💾 Data Persistence
// =======================

/**
 * Thông tin người chơi lưu vào localStorage
 */
export type PlayerProfile = {
    nickname: string;
    roomId: string;
};

/**
 * Helper type để mô tả các sự kiện emit trong game (nếu sau này có socket)
 */
export type GameEvent = {
    type: string;
    payload?: Record<string, unknown>;
};
