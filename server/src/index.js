import express from "express";
import { WSServer } from "./network/wsServer.js";

const PORT = 3000;

const app = express();
const server = app.listen(PORT, () => {
    console.log(`🚀 Warzone Clash multiplayer server running on port ${PORT}`);
});

// Khởi tạo WebSocket server
new WSServer(server);
