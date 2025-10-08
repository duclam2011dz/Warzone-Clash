# 🎯 Warzone Clash

**Warzone Clash** là một tựa game bắn súng top-down 2D được phát triển bằng **HTML5 Canvas**, **Tailwind CSS**, và **TypeScript**.  
Dự án được thiết kế theo kiến trúc module hiện đại, tối ưu cho maintainability và khả năng mở rộng trong tương lai.

---

## 🚀 Phiên bản hiện tại: `v1.0` (Client-Only)

### 🧱 Stack công nghệ

- **Frontend:** HTML5 Canvas + TypeScript + TailwindCSS (qua CDN)
- **Bundling:** TypeScript compiler (`tsc`)
- **Code Quality:** ESLint + Prettier (strict, 4-space indent)
- **Icons:** Font Awesome
- **UI/UX:** Smooth animation, custom fade transitions, full Tailwind styling

### ⚙️ Cấu trúc thư mục chính

```
public/
├── html/              # Chứa các trang (menu.html, index.html, ...)
├── src/
│   ├── components/    # Các module: Player, Bullet, Map, Camera
│   ├── utils/         # CanvasWrapper, Input, tiện ích chung
│   ├── pages/         # Logic từng trang riêng biệt
│   ├── types/         # global.d.ts - type định nghĩa dùng chung
│   ├── game.ts        # Entry point của game
│   └── ...
└── dist/              # Output build của TypeScript
```

---

## 🎮 Gameplay (v1.0)

- Điều khiển nhân vật bằng **WASD**
- Chuột để ngắm, **click trái** để bắn (delay 0.5s/viên)
- Camera **scrollable theo player**
- Map có **grid và giới hạn biên**
- Hiệu ứng **fade-out khi vào game từ menu**

---

## 🧭 Định hướng phát triển: `v1.1`

Mục tiêu của bản **1.1** là **mở rộng từ game offline sang multiplayer (online battle)**.

### 🧠 Stack dự kiến cho server:

- **Node.js** (JavaScript giai đoạn đầu)
- **Express.js** để quản lý routing và static assets
- **WebSocket (ws)** cho giao tiếp thời gian thực giữa client–server

> 🔄 Sau khi hệ thống server ổn định, toàn bộ code sẽ được **refactor sang TypeScript**  
> để đồng bộ với client, đảm bảo type-safety và dễ maintain hơn.

### 🎯 Tính năng dự kiến:

- Hệ thống phòng (Room) qua `roomId`
- Đồng bộ vị trí, hướng xoay, và đạn giữa người chơi
- Chat trong room (text-based)
- Simple matchmaking UI
- Cấu trúc project mới tách riêng `public/` và `server/`

---

## 🧰 Cách build & chạy local

```bash
# Cài dependencies
cd public
npm install

# Build project
npm run build

# Hoặc build + watch trong lúc dev
npm run dev
```

Sau khi build, mở `public/html/menu.html` trong trình duyệt để chơi game.

---

## 📜 License

MIT License © 2025  
Developed by Nguyễn Đức Lâm with ❤️ and caffeine.
