export type PlayerState = {
    id: string;
    x: number;
    y: number;
    angle: number;
};

export type ShootEventData = {
    type: "playerShoot";
    id: string;
    x: number;
    y: number;
    angle: number;
    speed: number;
};

export class WSClient {
    private socket: WebSocket | null = null;
    private readonly url: string;

    private playerId: string | null = null;
    private others: Map<string, PlayerState> = new Map();

    // === Event handlers ===
    private joinHandlers: Array<(player: PlayerState) => void> = [];
    private leaveHandlers: Array<(id: string) => void> = [];
    private shootHandlers: Array<(data: ShootEventData) => void> = [];
    private stateHandlers: Array<(players: PlayerState[]) => void> = [];

    constructor(url: string) {
        this.url = url;
    }

    connect(): void {
        this.socket = new WebSocket(this.url);

        this.socket.onopen = () => console.log("✅ Connected to Warzone Clash server");

        this.socket.onmessage = event => {
            const data = JSON.parse(event.data);

            switch (data.type) {
                // --- Khởi tạo ---
                case "init":
                    this.playerId = data.id;
                    console.log(`🧍 Your player ID: ${this.playerId}`);
                    break;

                // --- Nhận danh sách player hiện có ---
                case "playerList":
                    data.players.forEach((p: PlayerState) => this.others.set(p.id, p));
                    console.log(`📦 Loaded ${data.players.length} existing players`);
                    break;

                // --- Player mới vào ---
                case "playerJoin":
                    this.others.set(data.id, data);
                    this.joinHandlers.forEach(fn =>
                        fn({ id: data.id, x: data.x, y: data.y, angle: data.angle })
                    );
                    console.log(`🟢 Player joined: ${data.id}`);
                    break;

                // --- Player rời khỏi ---
                case "playerLeave":
                    this.others.delete(data.id);
                    this.leaveHandlers.forEach(fn => fn(data.id));
                    console.log(`🔴 Player left: ${data.id}`);
                    break;

                // --- Cập nhật state định kỳ từ server ---
                case "stateUpdate":
                    const updated: PlayerState[] = data.players.filter(
                        (p: PlayerState) => p.id !== this.playerId
                    );
                    updated.forEach(p => this.others.set(p.id, p));
                    this.stateHandlers.forEach(fn => fn(updated));
                    break;

                // --- Khi người khác bắn ---
                case "playerShoot":
                    this.shootHandlers.forEach(fn => fn(data as ShootEventData));
                    break;

                default:
                    console.warn("📩 Unknown message:", data);
            }
        };

        this.socket.onclose = () => console.warn("🔌 Disconnected from server");
        this.socket.onerror = err => console.error("⚠️ WS error:", err);
    }

    // === Gửi dữ liệu ===
    sendUpdate(x: number, y: number, angle: number): void {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ type: "update", x, y, angle }));
        }
    }

    sendShoot(x: number, y: number, angle: number, speed: number): void {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ type: "shoot", x, y, angle, speed }));
        }
    }

    // === Truy cập & callback ===
    getOtherPlayers(): PlayerState[] {
        return [...this.others.values()];
    }

    onPlayerJoin(handler: (player: PlayerState) => void): void {
        this.joinHandlers.push(handler);
    }

    onPlayerLeave(handler: (id: string) => void): void {
        this.leaveHandlers.push(handler);
    }

    onPlayerShoot(handler: (data: ShootEventData) => void): void {
        this.shootHandlers.push(handler);
    }

    onStateUpdate(handler: (players: PlayerState[]) => void): void {
        this.stateHandlers.push(handler);
    }
}
