const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));

let documentText = '// Start typing and share this URL to collaborate\n';

io.on('connection', (socket) => {
  socket.emit('init', documentText);

  socket.on('edit', (text) => {
    documentText = text;
    socket.broadcast.emit('update', documentText);
  });

  socket.on('cursor', (pos) => {
    socket.broadcast.emit('cursor', pos);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Collaborative editor running on http://localhost:${PORT}`));
