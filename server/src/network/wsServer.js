/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { WebSocketServer } from "ws";
import crypto from "crypto";

/**
 * Lớp điều khiển toàn bộ logic WebSocket server của Warzone Clash
 */
export class WSServer {
    constructor(httpServer) {
        this.wss = new WebSocketServer({ server: httpServer });
        this.players = new Map(); // Map<ws, { id, x, y, angle }>
        this.tps = 20; // tick per second
        this.interval = null;

        this.init();
    }

    // Khởi tạo event
    init() {
        console.log("🛰️  WebSocket server initialized");

        this.wss.on("connection", ws => this.handleConnection(ws));

        // Tick loop định kỳ (20 lần/s)
        this.interval = setInterval(() => this.tick(), 1000 / this.tps);
    }

    handleConnection(ws) {
        const id = crypto.randomUUID();
        this.players.set(ws, { id, x: 0, y: 0, angle: 0 });

        console.log(`🟢 Player connected: ${id}`);

        // Gửi init cho client mới
        ws.send(JSON.stringify({ type: "init", id }));

        // Gửi danh sách tất cả player hiện có (ngoại trừ chính nó)
        const others = [...this.players.values()]
            .filter(p => p.id !== id)
            .map(p => ({ id: p.id, x: p.x, y: p.y, angle: p.angle }));
        if (others.length > 0) {
            ws.send(JSON.stringify({ type: "playerList", players: others }));
        }

        // Thông báo cho người khác về player mới
        this.broadcastExcept(ws, { type: "playerJoin", id, x: 0, y: 0, angle: 0 });

        // Đăng ký listener
        ws.on("message", msg => this.handleMessage(ws, msg));
        ws.on("close", () => this.handleDisconnect(ws));
    }

    handleMessage(ws, msg) {
        try {
            const data = JSON.parse(msg);
            const player = this.players.get(ws);
            if (!player) return;

            switch (data.type) {
                case "update":
                    player.x = data.x;
                    player.y = data.y;
                    player.angle = data.angle;
                    break;

                case "shoot":
                    this.broadcastExcept(ws, {
                        type: "playerShoot",
                        id: player.id,
                        x: data.x,
                        y: data.y,
                        angle: data.angle,
                        speed: data.speed,
                    });
                    break;

                default:
                    console.warn("⚠️ Unknown message type:", data.type);
            }
        } catch (err) {
            console.error("❌ Invalid JSON:", err);
        }
    }

    handleDisconnect(ws) {
        const player = this.players.get(ws);
        if (!player) return;

        console.log(`🔴 Player disconnected: ${player.id}`);
        this.players.delete(ws);
        this.broadcastExcept(ws, { type: "playerLeave", id: player.id });

        if (this.players.size === 0 && this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    // Tick loop định kỳ để broadcast state tất cả player
    tick() {
        const snapshot = [...this.players.values()].map(p => ({
            id: p.id,
            x: p.x,
            y: p.y,
            angle: p.angle,
        }));
        const msg = JSON.stringify({ type: "stateUpdate", players: snapshot });
        for (const client of this.wss.clients) {
            if (client.readyState === 1) client.send(msg);
        }
    }

    broadcastExcept(sender, data) {
        const msg = JSON.stringify(data);
        for (const client of this.wss.clients) {
            if (client !== sender && client.readyState === 1) client.send(msg);
        }
    }
}
