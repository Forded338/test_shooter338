const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 3000;

// Отдаём статику (включая 3d.html из текущей папки)
app.use(express.static(__dirname));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '3d.html'));
});

// Хранилище комнат-серверов: roomId -> { id, name, maxPlayers, players: Map }
const rooms = new Map();
let autoServerCounter = 1;

function formatServerName(num) {
  return 'server' + String(num).padStart(4, '0');
}

function createRoom(name, maxPlayers = 20) {
  const cleanMax = Math.max(2, Math.min(20, Number(maxPlayers) || 20));
  const cleanName = String(name || '').trim().slice(0, 28) || formatServerName(autoServerCounter++);
  const id = 'srv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  const room = {
    id,
    name: cleanName,
    maxPlayers: cleanMax,
    players: new Map()
  };
  rooms.set(id, room);
  return room;
}

function getRoomList() {
  const list = [];
  rooms.forEach(room => {
    list.push({
      id: room.id,
      name: room.name,
      playersCount: room.players.size,
      maxPlayers: room.maxPlayers
    });
  });
  return list;
}

function broadcastRoomList() {
  io.emit('rooms_list', getRoomList());
}

function findOrCreateQuickPlayRoom() {
  for (const room of rooms.values()) {
    if (room.players.size < room.maxPlayers) {
      return room;
    }
  }
  while (true) {
    const candidateName = formatServerName(autoServerCounter++);
    let exists = false;
    for (const r of rooms.values()) {
      if (r.name === candidateName) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      return createRoom(candidateName, 20);
    }
  }
}

function leaveCurrentRoom(socket) {
  const roomId = socket.data.roomId;
  if (!roomId) return;
  const room = rooms.get(roomId);
  socket.leave(roomId);
  socket.data.roomId = null;

  if (room) {
    room.players.delete(socket.id);
    socket.to(room.id).emit('player_left', socket.id);
    if (room.players.size === 0) {
      rooms.delete(room.id);
    }
  }
  broadcastRoomList();
}

function joinRoom(socket, room, playerInit) {
  leaveCurrentRoom(socket);
  socket.join(room.id);
  socket.data.roomId = room.id;

  const pData = {
    id: socket.id,
    name: playerInit.name || ('Игрок_' + socket.id.slice(0, 4)),
    pos: playerInit.pos || { x: 0, y: 1.7, z: 5 },
    yaw: playerInit.yaw || 0,
    pitch: playerInit.pitch || 0,
    hp: 100,
    weaponId: playerInit.weaponId || 'knife'
  };
  room.players.set(socket.id, pData);

  const existingPlayers = [];
  room.players.forEach((val, key) => {
    if (key !== socket.id) existingPlayers.push(val);
  });

  socket.emit('joined_room', {
    room: {
      id: room.id,
      name: room.name,
      playersCount: room.players.size,
      maxPlayers: room.maxPlayers
    },
    selfId: socket.id,
    players: existingPlayers
  });

  socket.to(room.id).emit('player_joined', pData);
  broadcastRoomList();
}

io.on('connection', socket => {
  socket.emit('rooms_list', getRoomList());

  socket.on('get_rooms', () => {
    socket.emit('rooms_list', getRoomList());
  });

  socket.on('quick_play', (playerInit = {}) => {
    const room = findOrCreateQuickPlayRoom();
    joinRoom(socket, room, playerInit);
  });

  socket.on('create_and_join_room', ({ name, maxPlayers, playerInit } = {}) => {
    const room = createRoom(name, maxPlayers);
    joinRoom(socket, room, playerInit || {});
  });

  socket.on('join_room', ({ roomId, playerInit } = {}) => {
    const room = rooms.get(roomId);
    if (!room) {
      socket.emit('room_error', 'Сервер не найден');
      return;
    }
    if (room.players.size >= room.maxPlayers) {
      socket.emit('room_error', 'Сервер полон');
      return;
    }
    joinRoom(socket, room, playerInit || {});
  });

  socket.on('leave_room', () => {
    leaveCurrentRoom(socket);
  });

  socket.on('player_update', data => {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (!room || !room.players.has(socket.id)) return;
    const p = room.players.get(socket.id);
    if (data.pos) p.pos = data.pos;
    if (typeof data.yaw === 'number') p.yaw = data.yaw;
    if (typeof data.pitch === 'number') p.pitch = data.pitch;
    if (data.weaponId) p.weaponId = data.weaponId;
    if (typeof data.hp === 'number') p.hp = data.hp;

    socket.to(room.id).emit('player_moved', {
      id: socket.id,
      pos: p.pos,
      yaw: p.yaw,
      pitch: p.pitch,
      weaponId: p.weaponId,
      hp: p.hp
    });
  });

  socket.on('player_shot', shotData => {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    socket.to(roomId).emit('remote_shot', {
      shooterId: socket.id,
      ...shotData
    });
  });

  socket.on('player_hit', ({ targetId, damage, part } = {}) => {
    const roomId = socket.data.roomId;
    if (!roomId || !targetId || typeof damage !== 'number') return;
    const room = rooms.get(roomId);
    if (!room) return;
    const target = room.players.get(targetId);
    if (!target) return;

    target.hp = Math.max(0, +(target.hp - damage).toFixed(2));
    io.to(targetId).emit('take_damage', {
      attackerId: socket.id,
      damage,
      part,
      hp: target.hp
    });

    if (target.hp <= 0) {
      target.hp = 100;
      socket.emit('kill_confirmed', { victimId: targetId, reward: 250 });
      io.to(targetId).emit('player_died', { attackerId: socket.id });
    }
  });

  socket.on('player_respawn', pos => {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (!room || !room.players.has(socket.id)) return;
    const p = room.players.get(socket.id);
    p.hp = 100;
    if (pos) p.pos = pos;
    socket.to(room.id).emit('player_moved', {
      id: socket.id,
      pos: p.pos,
      hp: 100
    });
  });

  socket.on('disconnect', () => {
    leaveCurrentRoom(socket);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});