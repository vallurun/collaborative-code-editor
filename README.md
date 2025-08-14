# Collaborative Code Editor

A **real-time collaborative code editor** that lets multiple users edit the same document with **sub-second latency**.  
Built with **Node.js**, **Socket.io**, and plain **HTML/JS** (front-end), it demonstrates **full‑stack real-time systems**, **debugging**, and **production-ready** practices.

---

## 📌 Features
- **Real-time collaboration** using WebSockets (Socket.io)
- **Low latency** updates with simple conflict resolution (last-write-wins)
- **Live session state** shared across clients (document text + cursors)
- **Zero build tools** (run with Node and open in the browser)
- **Easy to extend** with auth, rooms, and persistence

---

## 🛠 Tech Stack
- **Backend:** Node.js, Express, Socket.io
- **Frontend:** HTML5, JavaScript
- **Dev:** npm scripts, Git

---

## 📂 Project Structure
```
collaborative-code-editor/
├── package.json        # npm scripts & dependencies
├── server.js           # Node.js + Socket.io server
├── public/
│   └── index.html      # Front-end UI
└── README.md
```

---

## ⚙️ Setup & Run

### 1) Install dependencies
```bash
npm install
```

### 2) Start the server
```bash
npm start
# or: node server.js
```

### 3) Open the app
Visit:
```
http://localhost:3000
```
Open the same URL in another tab or device to collaborate in real time.

---

## 🧪 Quick Test
1. Start the server (`npm start`).
2. Open two browser windows at `http://localhost:3000`.
3. Type in one window — updates appear in the other nearly instantly.

---

## 🧩 Extending the App
- **Rooms:** Add room IDs to the URL and use `io.to(room).emit(...)` to scope updates.
- **Persistence:** Save `documentText` to a database (Redis/Postgres) on change.
- **Auth:** Gate access with sessions/JWT and per-room permissions.
- **Cursors:** Broadcast cursor positions for richer collaboration UX.
- **Editor:** Swap `<textarea>` for Monaco or CodeMirror for syntax highlighting.

---

## 🧰 Troubleshooting
- Port already in use → change `PORT` env var: `PORT=4000 npm start`
- No updates between clients → check browser console and server logs for Socket.io connection errors.
- Firewalls/Corporate networks may block WebSockets → try a different network.

---

## 📄 License
MIT
