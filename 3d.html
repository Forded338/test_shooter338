<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>3D FFA Shooter</title>
<style>
  * { box-sizing: border-box; user-select: none; -webkit-user-select: none; margin: 0; padding: 0; }
  body, html { width: 100%; height: 100%; overflow: hidden; background: #111; font-family: Arial, sans-serif; color: #fff; touch-action: none; }
  #game-canvas { display: block; width: 100%; height: 100%; }

  /* Сплошной белый экран при ослеплении Flashbang */
  #flash-overlay {
    position: fixed; inset: 0; background: #ffffff; opacity: 0;
    pointer-events: none; z-index: 25;
  }

  /* Главное меню */
  #main-menu {
    position: fixed; inset: 0; z-index: 40;
    background: radial-gradient(circle at top, #233044, #0d1117 75%);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 20px; gap: 14px;
  }
  #main-menu h1 { font-size: 30px; letter-spacing: 1px; margin-bottom: 4px; text-align: center; }
  .menu-stats {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16);
    padding: 8px 16px; border-radius: 10px; font-size: 14px; color: #ddd;
  }
  .menu-btn {
    width: 260px; max-width: 90vw; padding: 15px 20px; border: none; border-radius: 12px;
    font-size: 18px; font-weight: bold; cursor: pointer; transition: transform 0.1s;
  }
  .menu-btn:active { transform: scale(0.97); }
  #btn-bots { background: #ffffff; color: #111111; box-shadow: 0 4px 0 #b8bec7; }
  #btn-play { background: #2ecc71; color: #ffffff; box-shadow: 0 4px 0 #1e8449; }
  #btn-servers { background: #f1c40f; color: #111111; box-shadow: 0 4px 0 #b7950b; }

  /* Список серверов и создание сервера */
  #servers-modal {
    display: none; position: fixed; inset: 0; z-index: 45;
    background: rgba(0, 0, 0, 0.88); padding: 16px; overflow-y: auto;
  }
  .modal-card {
    max-width: 680px; margin: 0 auto; background: #1c2128; border: 1px solid #3c444d;
    border-radius: 12px; padding: 16px;
  }
  .modal-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
  #btn-create-server {
    background: #3498db; color: #ffffff; border: none; padding: 10px 16px;
    border-radius: 8px; font-size: 15px; font-weight: bold; cursor: pointer;
    box-shadow: 0 3px 0 #21618c; margin-bottom: 14px; width: 100%;
  }
  #create-server-form {
    display: none; background: #262c36; border: 1px solid #444d56;
    border-radius: 10px; padding: 12px; margin-bottom: 14px;
  }
  .form-row { margin-bottom: 10px; }
  .form-row label { display: block; font-size: 13px; color: #ccc; margin-bottom: 4px; }
  .form-row input {
    width: 100%; padding: 9px 10px; border-radius: 6px; border: 1px solid #555;
    background: #14181f; color: #fff; font-size: 14px;
  }
  .confirm-create-btn {
    background: #27ae60; color: #fff; border: none; padding: 9px 16px;
    border-radius: 6px; font-weight: bold; cursor: pointer;
  }
  .server-item {
    background: #252b34; border: 1px solid #3c444d; border-radius: 8px;
    padding: 12px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px;
  }
  .join-srv-btn {
    background: #2ecc71; color: #fff; border: none; padding: 8px 14px;
    border-radius: 6px; font-weight: bold; cursor: pointer;
  }
  .join-srv-btn:disabled { background: #555; cursor: not-allowed; }

  /* HUD */
  #hud { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 10; }
  #crosshair {
    position: absolute; top: 50%; left: 50%; width: 16px; height: 16px;
    transform: translate(-50%, -50%);
  }
  #crosshair::before, #crosshair::after { content: ''; position: absolute; background: #00ff66; }
  #crosshair::before { top: 7px; left: 0; width: 16px; height: 2px; }
  #crosshair::after { left: 7px; top: 0; width: 2px; height: 16px; }

  #top-bar {
    position: absolute; top: 10px; left: 10px; right: 10px;
    display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap;
  }
  .stat-box {
    background: rgba(0, 0, 0, 0.72); border: 1px solid #444;
    padding: 6px 11px; border-radius: 8px; font-size: 13px; font-weight: bold;
  }
  #hp-val { color: #ff4d4d; }
  #money-val { color: #4dff88; }
  #kills-val { color: #ffd24d; }
  #ammo-val { color: #64b5f6; }

  .hud-btn {
    pointer-events: auto; background: #e67e22; color: #fff; border: none;
    padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: bold;
    cursor: pointer; box-shadow: 0 3px 0 #a8560d;
  }
  .hud-btn:active { transform: translateY(2px); }
  #reload-btn { background: #2980b9; box-shadow: 0 3px 0 #1b557a; }
  #menu-btn-hud { background: #555; box-shadow: 0 3px 0 #333; }

  /* Инвентарь 6 слотов */
  #inventory {
    position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
    display: flex; gap: 5px; pointer-events: auto;
  }
  .inv-slot {
    width: 56px; height: 54px; background: rgba(0,0,0,0.75);
    border: 2px solid #555; border-radius: 8px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    font-size: 10px; text-align: center; cursor: pointer; padding: 2px;
  }
  .inv-slot.active { border-color: #00ff66; background: rgba(0, 255, 102, 0.18); }
  .inv-slot span.slot-num { font-size: 9px; color: #aaa; }
  .inv-slot span.slot-ammo { font-size: 9px; color: #90caf9; margin-top: 1px; }

  /* Мобильное управление */
  #joy-zone {
    position: absolute; bottom: 20px; left: 16px; width: 124px; height: 124px;
    pointer-events: auto;
  }
  #joy-base {
    width: 116px; height: 116px; border-radius: 50%;
    background: rgba(255,255,255,0.12); border: 2px solid rgba(255,255,255,0.3);
    position: relative;
  }
  #joy-stick {
    width: 46px; height: 46px; border-radius: 50%;
    background: rgba(255,255,255,0.55); position: absolute;
    top: 33px; left: 33px;
  }

  #look-zone {
    position: absolute; top: 60px; right: 0; width: 55%; height: calc(100% - 150px);
    pointer-events: auto;
  }

  #fire-btn {
    position: absolute; bottom: 32px; right: 20px; width: 80px; height: 80px;
    border-radius: 50%; background: rgba(255, 50, 50, 0.68);
    border: 3px solid rgba(255,255,255,0.6); color: #fff; font-weight: bold;
    font-size: 14px; pointer-events: auto; display: flex; align-items: center; justify-content: center;
  }
  #fire-btn:active { background: rgba(255, 50, 50, 0.95); transform: scale(0.95); }

  #jump-btn {
    position: absolute; bottom: 124px; right: 30px; width: 56px; height: 56px;
    border-radius: 50%; background: rgba(255, 255, 255, 0.25);
    border: 2px solid rgba(255,255,255,0.5); color: #fff; font-weight: bold;
    font-size: 11px; pointer-events: auto; display: flex; align-items: center; justify-content: center;
  }

  #hit-indicator {
    position: absolute; top: 43%; left: 50%; transform: translate(-50%, -50%);
    font-size: 15px; font-weight: bold; color: #ffeb3b; text-shadow: 1px 1px 2px #000;
    opacity: 0; transition: opacity 0.15s; text-align: center;
  }

  /* Магазин */
  #shop-modal {
    display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.88);
    z-index: 35; pointer-events: auto; padding: 14px; overflow-y: auto;
  }
  .shop-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 8px; }
  .shop-tabs { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
  .tab-btn {
    background: #2e2e2e; color: #ccc; border: 1px solid #555;
    padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;
  }
  .tab-btn.active { background: #e67e22; color: #fff; border-color: #e67e22; }
  .close-btn { background: #c0392b; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer; }
  .item-card {
    background: #2a2a2a; border: 1px solid #444; border-radius: 8px;
    padding: 12px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; gap: 10px;
  }
  .item-info h3 { margin-bottom: 4px; color: #f39c12; font-size: 16px; }
  .item-specs { font-size: 12px; color: #ccc; line-height: 1.45; }
  .buy-btn {
    background: #27ae60; color: #fff; border: none; padding: 10px 14px;
    border-radius: 6px; font-weight: bold; cursor: pointer; min-width: 112px;
  }
  .buy-btn:disabled { background: #555; cursor: not-allowed; }
  #reset-save { margin-top: 10px; background: #444; color: #ccc; border: none; padding: 7px 12px; border-radius: 5px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>

<canvas id="game-canvas"></canvas>
<div id="flash-overlay"></div>

<!-- Главное меню -->
<div id="main-menu">
  <h1>3D FFA SHOOTER</h1>
  <div class="menu-stats">Баланс: $<span id="menu-money">800</span> | Фраги: <span id="menu-kills">0</span></div>
  <button class="menu-btn" id="btn-bots">Фарм ботов</button>
  <button class="menu-btn" id="btn-play">Играть</button>
  <button class="menu-btn" id="btn-servers">Список серверов</button>
</div>

<!-- Список серверов -->
<div id="servers-modal">
  <div class="modal-card">
    <div class="modal-top">
      <h2>Список серверов</h2>
      <button class="close-btn" id="close-servers">НАЗАД</button>
    </div>

    <button id="btn-create-server">Создать сервер</button>

    <div id="create-server-form">
      <div class="form-row">
        <label for="srv-name-input">Название сервера</label>
        <input type="text" id="srv-name-input" placeholder="Например: DustFFA или server0001" maxlength="28">
      </div>
      <div class="form-row">
        <label for="srv-max-input">Максимум игроков (от 2 до 20)</label>
        <input type="number" id="srv-max-input" min="2" max="20" value="20">
      </div>
      <button class="confirm-create-btn" id="confirm-create-server">Создать и войти</button>
    </div>

    <div id="servers-list">Загрузка списка серверов...</div>
  </div>
</div>

<!-- HUD игры -->
<div id="hud">
  <div id="crosshair"></div>
  <div id="hit-indicator"></div>

  <div id="top-bar">
    <div class="stat-box">Режим: <span id="mode-label">—</span></div>
    <div class="stat-box">HP: <span id="hp-val">100</span> | $<span id="money-val">800</span></div>
    <div class="stat-box">Патроны: <span id="ammo-val">—</span></div>
    <div class="stat-box">Фраги: <span id="kills-val">0</span></div>
    <button class="hud-btn" id="reload-btn">ПЕРЕЗАРЯДКА</button>
    <button class="hud-btn" id="shop-btn">МАГАЗИН</button>
    <button class="hud-btn" id="menu-btn-hud">МЕНЮ</button>
  </div>

  <div id="look-zone"></div>

  <div id="joy-zone">
    <div id="joy-base"><div id="joy-stick"></div></div>
  </div>

  <button id="jump-btn">ПРЫЖОК</button>
  <button id="fire-btn">ОГОНЬ</button>

  <div id="inventory"></div>
</div>

<!-- Магазин -->
<div id="shop-modal">
  <div class="modal-card" id="shop-content">
    <div class="shop-header">
      <h2>Магазин ($<span id="shop-money">800</span>)</h2>
      <button class="close-btn" id="close-shop">ЗАКРЫТЬ</button>
    </div>
    <div class="shop-tabs">
      <button class="tab-btn active" data-tab="weapons">Оружие</button>
      <button class="tab-btn" data-tab="grenades">Гранаты</button>
      <button class="tab-btn" data-tab="ammo">Патроны</button>
    </div>
    <div id="shop-list"></div>
    <button id="reset-save">Сбросить прогресс (вернуть $800)</button>
  </div>
</div>

<script src="/socket.io/socket.io.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
// ================= БАЗА ДАННЫХ ОРУЖИЯ И ГРАНАТ =================
const ITEMS = {
  knife: {
    id: 'knife',
    type: 'weapon',
    name: 'Нож',
    price: 0,
    caliber: 'Холодное оружие',
    massKg: 0.3,
    bulletSpeed: 0,
    bulletMassG: 0,
    rpm: 120,
    dmgBody: 33.35,
    dmgLegs: 33.35,
    dmgHead: 95.05,
    range: 3.2,
    auto: false,
    ammoLoadedMax: 0,
    ammoCarriedMax: 0,
    fullAmmoPrice: 0
  },
  glock: {
    id: 'glock',
    type: 'weapon',
    name: 'Glock',
    price: 159,
    caliber: '9mm Parabellum',
    massKg: 0.98,
    bulletSpeed: 363,
    bulletMassG: 7.8,
    rpm: 400,
    dmgBody: 27,
    dmgLegs: 19,
    dmgHead: 104,
    range: 220,
    auto: false,
    ammoLoadedMax: 12,
    ammoCarriedMax: 20,
    fullAmmoPrice: 15
  },
  deagle: {
    id: 'deagle',
    type: 'weapon',
    name: 'Desert Eagle',
    price: 396,
    caliber: '.50 AE',
    massKg: 2.24,
    bulletSpeed: 445,
    bulletMassG: 20.3,
    rpm: 267,
    dmgBody: 50,
    dmgLegs: 35,
    dmgHead: 143,
    range: 250,
    auto: false,
    ammoLoadedMax: 7,
    ammoCarriedMax: 14,
    fullAmmoPrice: 36
  },
  ak47: {
    id: 'ak47',
    type: 'weapon',
    name: 'АК-47',
    price: 2375,
    caliber: '7.62×39 мм',
    massKg: 4.79,
    bulletSpeed: 715,
    bulletMassG: 7.9,
    rpm: 600,
    dmgBody: 39,
    dmgLegs: 27,
    dmgHead: 111,
    range: 400,
    auto: true,
    ammoLoadedMax: 30,
    ammoCarriedMax: 90,
    fullAmmoPrice: 216
  },
  awp: {
    id: 'awp',
    type: 'weapon',
    name: 'AWP',
    price: 4758,
    caliber: '.338 Lapua Magnum',
    massKg: 6.0,
    bulletSpeed: 838,
    bulletMassG: 16.2,
    rpm: 40,
    dmgBody: 115,
    dmgLegs: 79,
    dmgHead: 328,
    range: 500,
    auto: false,
    ammoLoadedMax: 10,
    ammoCarriedMax: 0,
    fullAmmoPrice: 500
  },
  m249: {
    id: 'm249',
    type: 'weapon',
    name: 'M249',
    price: 5201,
    caliber: '5.56×45mm NATO',
    massKg: 10.0,
    bulletSpeed: 914,
    bulletMassG: 4.0,
    rpm: 600,
    dmgBody: 36,
    dmgLegs: 25,
    dmgHead: 103,
    range: 420,
    auto: true,
    ammoLoadedMax: 50,
    ammoCarriedMax: 200,
    fullAmmoPrice: 1300
  },
  he_grenade: {
    id: 'he_grenade',
    type: 'grenade',
    name: 'HE Граната',
    price: 250,
    massKg: 0.45,
    dmgMin: 50,
    dmgMax: 122,
    radius: 5.0
  },
  smoke_grenade: {
    id: 'smoke_grenade',
    type: 'grenade',
    name: 'Дымовая Граната',
    price: 129,
    massKg: 0.5,
    radius: 7.5,
    duration: 7.5
  },
  flashbang: {
    id: 'flashbang',
    type: 'grenade',
    name: 'Flashbang',
    price: 201,
    massKg: 0.44,
    radius: 14.0,
    duration: 4.0
  }
};

// ================= ОБЩЕЕ СОХРАНЕНИЕ ПРОГРЕССА =================
const SAVE_KEY = 'ffa_3d_shooter_global_save_v1';

function createDefaultAmmoState() {
  const ammo = {};
  Object.values(ITEMS).forEach(item => {
    if (item.type === 'weapon' && item.id !== 'knife') {
      ammo[item.id] = {
        loaded: item.ammoLoadedMax,
        carried: item.ammoCarriedMax
      };
    }
  });
  return ammo;
}

let playerState = {
  hp: 100,
  alive: true,
  money: 800,
  kills: 0,
  inventory: ['knife'],
  activeSlot: 0,
  ammo: createDefaultAmmoState()
};

function loadProgress() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    playerState.money = typeof parsed.money === 'number' ? parsed.money : 800;
    playerState.kills = typeof parsed.kills === 'number' ? parsed.kills : 0;
    if (Array.isArray(parsed.inventory) && parsed.inventory.length > 0) {
      playerState.inventory = parsed.inventory.filter(id => ITEMS[id]).slice(0, 6);
      if (playerState.inventory.length === 0) playerState.inventory = ['knife'];
    }
    playerState.activeSlot = Math.min(Math.max(0, parsed.activeSlot || 0), playerState.inventory.length - 1);

    const defAmmo = createDefaultAmmoState();
    if (parsed.ammo && typeof parsed.ammo === 'object') {
      Object.keys(defAmmo).forEach(wId => {
        if (parsed.ammo[wId]) {
          defAmmo[wId].loaded = Math.max(0, Math.min(ITEMS[wId].ammoLoadedMax, Number(parsed.ammo[wId].loaded) || 0));
          defAmmo[wId].carried = Math.max(0, Math.min(ITEMS[wId].ammoCarriedMax, Number(parsed.ammo[wId].carried) || 0));
        }
      });
    }
    playerState.ammo = defAmmo;
  } catch (e) {}
}

function saveProgress() {
  localStorage.setItem(SAVE_KEY, JSON.stringify({
    money: playerState.money,
    kills: playerState.kills,
    inventory: playerState.inventory,
    activeSlot: playerState.activeSlot,
    ammo: playerState.ammo
  }));
  updateMenuStats();
}

function updateMenuStats() {
  document.getElementById('menu-money').textContent = playerState.money;
  document.getElementById('menu-kills').textContent = playerState.kills;
}

loadProgress();
updateMenuStats();

// ================= СОСТОЯНИЕ РЕЖИМА И СЕТИ =================
let gameMode = null; // null | 'bots' | 'online'
let currentServerName = '';

const socket = typeof io === 'function' ? io() : null;
const remotePlayers = new Map(); // id -> { group, weaponMount, currentWeaponId, hp, alive }
const remoteHitMeshes = [];

// ================= ИНИЦИАЛИЗАЦИЯ THREE.JS =================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 45, 200);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 350);
camera.rotation.order = 'YXZ';
scene.add(camera);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.75);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
dirLight.position.set(40, 70, 30);
dirLight.castShadow = true;
dirLight.shadow.camera.left = -60;
dirLight.shadow.camera.right = 60;
dirLight.shadow.camera.top = 60;
dirLight.shadow.camera.bottom = -60;
scene.add(dirLight);

// ================= КАРТА И ПРЕПЯТСТВИЯ =================
const obstacles = [];

const floorGeo = new THREE.PlaneGeometry(160, 160);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x5c6358, roughness: 0.9 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

function addBoxObstacle(x, y, z, w, h, d, color) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.7 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y + h / 2, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);

  obstacles.push({
    mesh,
    minX: x - w / 2,
    maxX: x + w / 2,
    minZ: z - d / 2,
    maxZ: z + d / 2,
    topY: y + h
  });
}

addBoxObstacle(0, 0, -80, 160, 8, 2, 0x3b3b3b);
addBoxObstacle(0, 0, 80, 160, 8, 2, 0x3b3b3b);
addBoxObstacle(-80, 0, 0, 2, 8, 160, 0x3b3b3b);
addBoxObstacle(80, 0, 0, 2, 8, 160, 0x3b3b3b);

addBoxObstacle(0, 0, -15, 8, 3.5, 2, 0x8d6e63);
addBoxObstacle(-14, 0, -8, 3, 2.5, 3, 0xb08d57);
addBoxObstacle(14, 0, -10, 4, 4, 4, 0x607d8b);
addBoxObstacle(-22, 0, 14, 10, 3.5, 2, 0x795548);
addBoxObstacle(20, 0, 18, 3, 2, 6, 0xb08d57);
addBoxObstacle(0, 0, 25, 6, 3, 6, 0x546e7a);
addBoxObstacle(-35, 0, -28, 8, 5, 8, 0x455a64);
addBoxObstacle(32, 0, -30, 6, 3, 3, 0xa1887f);
addBoxObstacle(-10, 0, -40, 14, 3.5, 2, 0x6d4c41);
addBoxObstacle(28, 0, 40, 9, 4, 3, 0x78909c);

// ================= 3D МОДЕЛИ ОРУЖИЯ И ГРАНАТ =================
const weaponHolder = new THREE.Group();
weaponHolder.position.set(0.28, -0.26, -0.45);
camera.add(weaponHolder);

function createKnifeModel() {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.04, 0.13), new THREE.MeshStandardMaterial({ color: 0x222222 }));
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.03, 0.18), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.8, roughness: 0.2 }));
  blade.position.set(0, 0.005, -0.15);
  g.add(handle, blade);
  g.rotation.set(0.2, 0.1, 0);
  return g;
}

function createGlockModel() {
  const g = new THREE.Group();
  const slide = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.045, 0.2), new THREE.MeshStandardMaterial({ color: 0x2c3034, metalness: 0.75, roughness: 0.3 }));
  slide.position.set(0, 0.035, -0.05);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.11, 0.055), new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.85 }));
  frame.position.set(0, -0.025, 0.02);
  frame.rotation.x = 0.2;
  g.add(slide, frame);
  return g;
}

function createDeagleModel() {
  const g = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.055, 0.26), new THREE.MeshStandardMaterial({ color: 0xd0d5dd, metalness: 0.85, roughness: 0.25 }));
  barrel.position.set(0, 0.04, -0.08);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.12, 0.065), new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: 0.8 }));
  grip.position.set(0, -0.03, 0.02);
  grip.rotation.x = 0.22;
  g.add(barrel, grip);
  return g;
}

function createAK47Model() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, metalness: 0.7, roughness: 0.35 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.6 });
  const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.32), metal);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 8), metal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.015, -0.3);
  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.055, 0.18), wood);
  handguard.position.set(0, 0.005, -0.22);
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.08, 0.22), wood);
  stock.position.set(0, -0.015, 0.25);
  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.065), metal);
  mag.position.set(0, -0.1, -0.05);
  mag.rotation.x = -0.3;
  g.add(receiver, barrel, handguard, stock, mag);
  return g;
}

function createAWPModel() {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: 0x2e4a27, roughness: 0.65 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.8, roughness: 0.3 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.52), green);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.5, 8), dark);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.025, -0.45);
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.28, 12), dark);
  scope.rotation.x = Math.PI / 2;
  scope.position.set(0, 0.065, -0.05);
  g.add(body, barrel, scope);
  return g;
}

function createM249Model() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x343a40, metalness: 0.75, roughness: 0.35 });
  const boxMag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 0.11), new THREE.MeshStandardMaterial({ color: 0x495057, roughness: 0.6 }));
  boxMag.position.set(-0.02, -0.08, -0.06);
  const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.085, 0.36), metal);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.42, 8), metal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.01, -0.36);
  g.add(receiver, barrel, boxMag);
  return g;
}

function createGrenadeModel(colorHex) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.5 })
  );
  const fuse = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.04, 8),
    new THREE.MeshStandardMaterial({ color: 0xd0d0d0, metalness: 0.8 })
  );
  fuse.position.y = 0.06;
  g.add(body, fuse);
  return g;
}

const modelFactories = {
  knife: createKnifeModel,
  glock: createGlockModel,
  deagle: createDeagleModel,
  ak47: createAK47Model,
  awp: createAWPModel,
  m249: createM249Model,
  he_grenade: () => createGrenadeModel(0x3b6e2c),
  smoke_grenade: () => createGrenadeModel(0x5c6670),
  flashbang: () => createGrenadeModel(0xd9dee3)
};

function buildItemModel(itemId) {
  const factory = modelFactories[itemId] || modelFactories.knife;
  return factory();
}

let currentWeaponMesh = null;
function equipItemModel(itemId) {
  if (currentWeaponMesh) weaponHolder.remove(currentWeaponMesh);
  currentWeaponMesh = buildItemModel(itemId);
  weaponHolder.add(currentWeaponMesh);
}

// ================= БОТЫ (РЕЖИМ "ФАРМ БОТОВ") =================
const bots = [];
const botHitMeshes = [];

const BOT_SPAWNS = [
  { x: 0, z: -22 },
  { x: -18, z: -15 },
  { x: 18, z: -18 },
  { x: -26, z: 6 },
  { x: 26, z: 10 },
  { x: 0, z: 34 },
  { x: -32, z: -36 },
  { x: 35, z: -22 }
];

function createHumanoidModel(legColor, bodyColor, headColor) {
  const group = new THREE.Group();
  const legs = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.85, 0.35), new THREE.MeshStandardMaterial({ color: legColor }));
  legs.position.y = 0.425;
  legs.castShadow = true;

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.38), new THREE.MeshStandardMaterial({ color: bodyColor }));
  body.position.y = 1.175;
  body.castShadow = true;

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.35, 0.36), new THREE.MeshStandardMaterial({ color: headColor }));
  head.position.y = 1.675;
  head.castShadow = true;

  const weaponMount = new THREE.Group();
  weaponMount.position.set(0.42, 1.15, -0.35);
  weaponMount.scale.setScalar(1.35);

  group.add(legs, body, head, weaponMount);
  return { group, legs, body, head, weaponMount };
}

function initBots() {
  clearBots();
  BOT_SPAWNS.forEach(pos => {
    const model = createHumanoidModel(0x2c3e50, 0xc0392b, 0xf1c27d);
    model.group.position.set(pos.x, 0, pos.z);
    scene.add(model.group);

    const botObj = {
      group: model.group,
      hp: 100,
      alive: true,
      spawnPos: pos,
      respawnTimer: null
    };
    model.legs.userData = { bot: botObj, part: 'legs' };
    model.body.userData = { bot: botObj, part: 'body' };
    model.head.userData = { bot: botObj, part: 'head' };

    bots.push(botObj);
    botHitMeshes.push(model.legs, model.body, model.head);
  });
}

function clearBots() {
  bots.forEach(b => {
    if (b.respawnTimer) clearTimeout(b.respawnTimer);
    scene.remove(b.group);
  });
  bots.length = 0;
  botHitMeshes.length = 0;
}

// ================= СЕТЕВЫЕ ИГРОКИ (ВИДЯТ ОРУЖИЕ ДРУГ ДРУГА) =================
function setRemotePlayerWeapon(rp, weaponId) {
  const wId = weaponId && ITEMS[weaponId] ? weaponId : 'knife';
  if (rp.currentWeaponId === wId && rp.weaponMesh) return;
  if (rp.weaponMesh) {
    rp.weaponMount.remove(rp.weaponMesh);
  }
  rp.weaponMesh = buildItemModel(wId);
  rp.weaponMount.add(rp.weaponMesh);
  rp.currentWeaponId = wId;
}

function setRemotePlayerAlive(rp, isAlive) {
  rp.alive = Boolean(isAlive);
  rp.group.visible = rp.alive;
}

function addRemotePlayer(pData) {
  if (remotePlayers.has(pData.id)) return;
  const model = createHumanoidModel(0x1f618d, 0x2980b9, 0xf1c27d);
  model.group.position.set(pData.pos?.x || 0, 0, pData.pos?.z || 0);
  if (typeof pData.yaw === 'number') model.group.rotation.y = pData.yaw;
  scene.add(model.group);

  const rp = {
    id: pData.id,
    group: model.group,
    weaponMount: model.weaponMount,
    weaponMesh: null,
    currentWeaponId: null,
    hp: pData.hp ?? 100,
    alive: pData.alive !== false
  };

  setRemotePlayerWeapon(rp, pData.weaponId || 'knife');
  setRemotePlayerAlive(rp, rp.alive);

  model.legs.userData = { remotePlayerId: pData.id, part: 'legs' };
  model.body.userData = { remotePlayerId: pData.id, part: 'body' };
  model.head.userData = { remotePlayerId: pData.id, part: 'head' };

  remotePlayers.set(pData.id, rp);
  remoteHitMeshes.push(model.legs, model.body, model.head);
}

function removeRemotePlayer(id) {
  const rp = remotePlayers.get(id);
  if (!rp) return;
  scene.remove(rp.group);
  for (let i = remoteHitMeshes.length - 1; i >= 0; i--) {
    if (remoteHitMeshes[i].userData?.remotePlayerId === id) {
      remoteHitMeshes.splice(i, 1);
    }
  }
  remotePlayers.delete(id);
}

function clearRemotePlayers() {
  Array.from(remotePlayers.keys()).forEach(removeRemotePlayer);
}

// ================= ПУЛИ И ГРАНАТЫ =================
const bullets = [];
const bulletGeo = new THREE.SphereGeometry(0.06, 6, 6);
const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffee55 });

function spawnBullet(origin, dir, weapon, isLocal = true) {
  const mesh = new THREE.Mesh(bulletGeo, bulletMat);
  mesh.position.copy(origin);
  scene.add(mesh);

  bullets.push({
    mesh,
    pos: origin.clone(),
    dir: dir.clone().normalize(),
    speed: weapon.bulletSpeed,
    weapon,
    traveled: 0,
    isLocal
  });
}

const activeGrenades = [];
const smokeClouds = [];
const flashOverlay = document.getElementById('flash-overlay');
let flashHideTimer = null;

function throwGrenade(item, dir) {
  const colorMap = { he_grenade: 0x3b6e2c, smoke_grenade: 0x5c6670, flashbang: 0xd9dee3 };
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 10, 10),
    new THREE.MeshStandardMaterial({ color: colorMap[item.id] || 0x333333 })
  );
  const startPos = camera.position.clone().addScaledVector(dir, 0.6);
  mesh.position.copy(startPos);
  scene.add(mesh);

  const vel = dir.clone().normalize().multiplyScalar(16);
  vel.y += 4.5;

  activeGrenades.push({
    item,
    mesh,
    pos: startPos,
    vel,
    fuse: 2.0
  });
}

// Flashbang: в радиусе 14 м экран полностью белый у всех задетых игроков
function triggerFlashbang(pos, radius, duration) {
  if (!playerState.alive) return;
  const dist = camera.position.distanceTo(pos);
  if (dist <= radius) {
    flashOverlay.style.transition = 'none';
    flashOverlay.style.opacity = '1';
    clearTimeout(flashHideTimer);
    flashHideTimer = setTimeout(() => {
      flashOverlay.style.transition = `opacity ${duration}s ease-out`;
      flashOverlay.style.opacity = '0';
    }, 600);
  }
}

function spawnSmokeCloud(pos, radius, duration) {
  const group = new THREE.Group();
  group.position.set(pos.x, pos.y, pos.z);
  const puffMat = new THREE.MeshStandardMaterial({
    color: 0xd8dee9,
    transparent: true,
    opacity: 0.9,
    roughness: 1
  });
  const offsets = [
    [0, 1.2, 0, radius * 0.55],
    [-1.6, 1.0, 1.2, radius * 0.45],
    [1.7, 1.1, -1.1, radius * 0.45],
    [1.2, 0.9, 1.5, radius * 0.4],
    [-1.4, 1.3, -1.5, radius * 0.42]
  ];
  offsets.forEach(([ox, oy, oz, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), puffMat);
    m.position.set(ox, oy, oz);
    group.add(m);
  });
  scene.add(group);
  smokeClouds.push({ group, expiresAt: performance.now() + duration * 1000 });
}

function detonateHE(pos, item) {
  const boom = new THREE.Mesh(
    new THREE.SphereGeometry(item.radius, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff6d00, transparent: true, opacity: 0.55 })
  );
  boom.position.copy(pos);
  scene.add(boom);
  setTimeout(() => scene.remove(boom), 180);

  if (gameMode === 'bots') {
    bots.forEach(bot => {
      if (!bot.alive) return;
      const center = bot.group.position.clone().add(new THREE.Vector3(0, 0.9, 0));
      const dist = center.distanceTo(pos);
      if (dist <= item.radius) {
        const randDmg = item.dmgMin + Math.random() * (item.dmgMax - item.dmgMin);
        const falloff = Math.max(0.25, 1 - dist / (item.radius * 1.15));
        applyBotDamage(bot, +(randDmg * falloff).toFixed(2), 'HE ВЗРЫВ');
      }
    });
  } else if (gameMode === 'online' && socket) {
    remotePlayers.forEach((rp, id) => {
      if (!rp.alive) return;
      const center = rp.group.position.clone().add(new THREE.Vector3(0, 0.9, 0));
      const dist = center.distanceTo(pos);
      if (dist <= item.radius) {
        const randDmg = item.dmgMin + Math.random() * (item.dmgMax - item.dmgMin);
        const falloff = Math.max(0.25, 1 - dist / (item.radius * 1.15));
        setRemotePlayerAlive(rp, false);
        socket.emit('player_hit', {
          targetId: id,
          damage: +(randDmg * falloff).toFixed(2),
          part: 'body'
        });
      }
    });
  }
}

// ================= СТРЕЛЬБА, ПЕРЕЗАРЯДКА И МГНОВЕННАЯ СМЕРТЬ =================
let lastShotTime = 0;
let isFiring = false;
let recoilAnim = 0;

const hitIndicator = document.getElementById('hit-indicator');
let hitTimer = null;
function showHitMessage(text, color = '#ffeb3b') {
  hitIndicator.textContent = text;
  hitIndicator.style.color = color;
  hitIndicator.style.opacity = '1';
  clearTimeout(hitTimer);
  hitTimer = setTimeout(() => { hitIndicator.style.opacity = '0'; }, 650);
}

function getActiveItem() {
  const id = playerState.inventory[playerState.activeSlot] || 'knife';
  return ITEMS[id] || ITEMS.knife;
}

function rewardKill() {
  playerState.kills += 1;
  playerState.money += 250;
  saveProgress();
  updateHUD();
  showHitMessage('УБИЙСТВО! +$250', '#00ff66');
}

function applyBotDamage(bot, dmg, label) {
  if (!bot.alive) return;
  bot.hp = +(bot.hp - dmg).toFixed(2);
  showHitMessage(`${label} -${dmg} HP (осталось ${Math.max(0, bot.hp)})`, label.includes('ГОЛОВА') ? '#ff3b3b' : '#ffeb3b');

  if (bot.hp <= 0) {
    bot.alive = false;
    bot.group.visible = false;
    rewardKill();

    bot.respawnTimer = setTimeout(() => {
      bot.hp = 100;
      bot.alive = true;
      bot.group.visible = true;
    }, 3000);
  }
}

function calcPartDamage(weapon, part) {
  if (part === 'head') return { dmg: weapon.dmgHead, label: 'ГОЛОВА!' };
  if (part === 'legs') return { dmg: weapon.dmgLegs, label: 'НОГИ' };
  return { dmg: weapon.dmgBody, label: 'ТЕЛО' };
}

function handleHitTarget(userData, weapon) {
  if (!userData) return;
  if (userData.bot && gameMode === 'bots') {
    const { dmg, label } = calcPartDamage(weapon, userData.part);
    applyBotDamage(userData.bot, dmg, label);
  } else if (userData.remotePlayerId && gameMode === 'online' && socket) {
    const rp = remotePlayers.get(userData.remotePlayerId);
    if (!rp || !rp.alive) return;
    const { dmg, label } = calcPartDamage(weapon, userData.part);
    setRemotePlayerAlive(rp, false);
    socket.emit('player_hit', {
      targetId: userData.remotePlayerId,
      damage: dmg,
      part: userData.part
    });
    showHitMessage(`${label} -${dmg} HP`, label.includes('ГОЛОВА') ? '#ff3b3b' : '#ffeb3b');
  }
}

function reloadActiveWeapon() {
  const item = getActiveItem();
  if (item.type !== 'weapon' || item.id === 'knife' || item.ammoCarriedMax <= 0) return;
  const a = playerState.ammo[item.id];
  if (!a) return;
  const needed = item.ammoLoadedMax - a.loaded;
  if (needed <= 0 || a.carried <= 0) return;
  const take = Math.min(needed, a.carried);
  a.loaded += take;
  a.carried -= take;
  saveProgress();
  updateHUD();
  showHitMessage('Перезарядка завершена', '#64b5f6');
}

document.getElementById('reload-btn').onclick = reloadActiveWeapon;

const raycaster = new THREE.Raycaster();
const activeTargetMeshes = () => (gameMode === 'bots' ? botHitMeshes : remoteHitMeshes);

function tryShoot() {
  if (!gameMode || !playerState.alive) return;
  const item = getActiveItem();
  const now = performance.now();
  const delayMs = item.type === 'grenade' ? 500 : (60000 / item.rpm);
  if (now - lastShotTime < delayMs) return;

  const camDir = new THREE.Vector3();
  camera.getWorldDirection(camDir);

  if (item.type === 'grenade') {
    lastShotTime = now;
    recoilAnim = 1.0;
    throwGrenade(item, camDir);
    playerState.inventory.splice(playerState.activeSlot, 1);
    if (playerState.inventory.length === 0) playerState.inventory = ['knife'];
    playerState.activeSlot = Math.min(playerState.activeSlot, playerState.inventory.length - 1);
    saveProgress();
    updateHUD();
    return;
  }

  if (item.id === 'knife') {
    lastShotTime = now;
    recoilAnim = 1.0;
    raycaster.set(camera.position, camDir);
    raycaster.far = item.range;
    const hits = raycaster.intersectObjects(activeTargetMeshes(), false);
    if (hits.length > 0) {
      handleHitTarget(hits[0].object.userData, item);
    }
    return;
  }

  const a = playerState.ammo[item.id];
  if (!a || a.loaded <= 0) {
    lastShotTime = now;
    if (a && a.carried > 0) {
      reloadActiveWeapon();
    } else {
      showHitMessage('Нет патронов! Зайди в магазин', '#ff5252');
    }
    return;
  }

  lastShotTime = now;
  recoilAnim = 1.0;
  a.loaded -= 1;
  saveProgress();
  updateHUD();

  const muzzlePos = camera.position.clone().addScaledVector(camDir, 0.5);
  spawnBullet(muzzlePos, camDir, item, true);

  if (gameMode === 'online' && socket) {
    socket.emit('player_shot', {
      origin: { x: muzzlePos.x, y: muzzlePos.y, z: muzzlePos.z },
      dir: { x: camDir.x, y: camDir.y, z: camDir.z },
      speed: item.bulletSpeed,
      range: item.range
    });
  }
}

// ================= ИГРОК, ДВИЖЕНИЕ И КОЛЛИЗИИ =================
const player = {
  pos: new THREE.Vector3(0, 1.7, 5),
  velY: 0,
  yaw: 0,
  pitch: 0,
  onGround: true,
  radius: 0.45
};

function respawnLocalPlayer() {
  playerState.hp = 100;
  playerState.alive = true;
  const rx = (Math.random() - 0.5) * 60;
  const rz = (Math.random() - 0.5) * 60;
  player.pos.set(rx, 1.7, rz);
  player.velY = 0;
  updateHUD();
  if (gameMode === 'online' && socket) {
    socket.emit('player_respawn', { x: player.pos.x, y: player.pos.y, z: player.pos.z });
  }
}

function checkCollision(x, z) {
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (x + player.radius > o.minX && x - player.radius < o.maxX &&
        z + player.radius > o.minZ && z - player.radius < o.maxZ) {
      return true;
    }
  }
  return false;
}

// ================= МОБИЛЬНОЕ И ПК УПРАВЛЕНИЕ =================
let moveInput = { x: 0, y: 0 };

const joyZone = document.getElementById('joy-zone');
const joyStick = document.getElementById('joy-stick');
let joyTouchId = null;
const joyCenter = { x: 58, y: 58 };

joyZone.addEventListener('touchstart', e => {
  e.preventDefault();
  const t = e.changedTouches[0];
  joyTouchId = t.identifier;
  updateJoystick(t);
}, { passive: false });

joyZone.addEventListener('touchmove', e => {
  e.preventDefault();
  for (let t of e.changedTouches) {
    if (t.identifier === joyTouchId) updateJoystick(t);
  }
}, { passive: false });

joyZone.addEventListener('touchend', e => {
  for (let t of e.changedTouches) {
    if (t.identifier === joyTouchId) {
      joyTouchId = null;
      moveInput.x = 0;
      moveInput.y = 0;
      joyStick.style.transform = 'translate(0px, 0px)';
    }
  }
});

function updateJoystick(touch) {
  const rect = joyZone.getBoundingClientRect();
  let dx = touch.clientX - rect.left - joyCenter.x;
  let dy = touch.clientY - rect.top - joyCenter.y;
  const maxR = 40;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
  joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
  moveInput.x = dx / maxR;
  moveInput.y = dy / maxR;
}

const lookZone = document.getElementById('look-zone');
let lookTouchId = null;
let lastLookX = 0, lastLookY = 0;

lookZone.addEventListener('touchstart', e => {
  e.preventDefault();
  const t = e.changedTouches[0];
  lookTouchId = t.identifier;
  lastLookX = t.clientX;
  lastLookY = t.clientY;
}, { passive: false });

lookZone.addEventListener('touchmove', e => {
  e.preventDefault();
  for (let t of e.changedTouches) {
    if (t.identifier === lookTouchId) {
      const dx = t.clientX - lastLookX;
      const dy = t.clientY - lastLookY;
      lastLookX = t.clientX;
      lastLookY = t.clientY;
      player.yaw -= dx * 0.0055;
      player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch - dy * 0.0055));
    }
  }
}, { passive: false });

lookZone.addEventListener('touchend', e => {
  for (let t of e.changedTouches) {
    if (t.identifier === lookTouchId) lookTouchId = null;
  }
});

const fireBtn = document.getElementById('fire-btn');
fireBtn.addEventListener('touchstart', e => { e.preventDefault(); isFiring = true; tryShoot(); }, { passive: false });
fireBtn.addEventListener('touchend', () => { isFiring = false; });
fireBtn.addEventListener('mousedown', () => { isFiring = true; tryShoot(); });
window.addEventListener('mouseup', () => { isFiring = false; });

document.getElementById('jump-btn').addEventListener('touchstart', e => {
  e.preventDefault();
  if (player.onGround && playerState.alive) { player.velY = 6.5; player.onGround = false; }
}, { passive: false });

const keys = {};
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (!gameMode || !playerState.alive) return;
  if (e.code === 'Space' && player.onGround) { player.velY = 6.5; player.onGround = false; }
  if (e.code === 'KeyR') reloadActiveWeapon();
  if (e.code.startsWith('Digit')) {
    const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
    if (idx >= 0 && idx < playerState.inventory.length) selectSlot(idx);
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

canvas.addEventListener('click', () => {
  if (gameMode && document.pointerLockElement !== canvas && window.innerWidth > 900) {
    canvas.requestPointerLock();
  }
});
window.addEventListener('mousemove', e => {
  if (gameMode && document.pointerLockElement === canvas) {
    player.yaw -= e.movementX * 0.0025;
    player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch - e.movementY * 0.0025));
  }
});
canvas.addEventListener('mousedown', e => {
  if (gameMode && document.pointerLockElement === canvas && e.button === 0) {
    isFiring = true;
    tryShoot();
  }
});

// ================= МЕНЮ, СЕРВЕРЫ, ИНВЕНТАРЬ И МАГАЗИН =================
const mainMenuEl = document.getElementById('main-menu');
const hudEl = document.getElementById('hud');
const serversModalEl = document.getElementById('servers-modal');
const createFormEl = document.getElementById('create-server-form');

function syncPlayerStateNow() {
  if (gameMode === 'online' && socket) {
    socket.emit('player_update', {
      pos: { x: player.pos.x, y: player.pos.y, z: player.pos.z },
      yaw: player.yaw,
      pitch: player.pitch,
      weaponId: getActiveItem().id,
      hp: playerState.hp,
      alive: playerState.alive
    });
  }
}

function enterGameMode(mode, serverTitle = '') {
  gameMode = mode;
  currentServerName = serverTitle;
  playerState.hp = 100;
  playerState.alive = true;
  player.pos.set(0, 1.7, 5);
  player.velY = 0;

  mainMenuEl.style.display = 'none';
  serversModalEl.style.display = 'none';
  hudEl.style.display = 'block';

  document.getElementById('mode-label').textContent =
    mode === 'bots' ? 'Фарм ботов' : `Онлайн: ${serverTitle}`;

  if (mode === 'bots') {
    clearRemotePlayers();
    initBots();
  } else {
    clearBots();
  }

  updateHUD();
  syncPlayerStateNow();
}

function exitToMainMenu() {
  if (document.pointerLockElement === canvas) {
    document.exitPointerLock();
  }
  isFiring = false;
  if (gameMode === 'online' && socket) {
    socket.emit('leave_room');
  }
  clearBots();
  clearRemotePlayers();
  gameMode = null;
  currentServerName = '';
  hudEl.style.display = 'none';
  mainMenuEl.style.display = 'flex';
  updateMenuStats();
}

document.getElementById('btn-bots').onclick = () => enterGameMode('bots', 'Фарм ботов');

document.getElementById('btn-play').onclick = () => {
  if (!socket) {
    alert('Нет подключения к серверу (запусти через server.js)');
    return;
  }
  socket.emit('quick_play', {
    pos: { x: 0, y: 1.7, z: 5 },
    yaw: player.yaw,
    pitch: player.pitch,
    weaponId: getActiveItem().id
  });
};

document.getElementById('btn-servers').onclick = () => {
  serversModalEl.style.display = 'block';
  createFormEl.style.display = 'none';
  if (socket) socket.emit('get_rooms');
};

document.getElementById('close-servers').onclick = () => {
  serversModalEl.style.display = 'none';
};

document.getElementById('btn-create-server').onclick = () => {
  createFormEl.style.display = createFormEl.style.display === 'block' ? 'none' : 'block';
};

document.getElementById('confirm-create-server').onclick = () => {
  if (!socket) return;
  const name = document.getElementById('srv-name-input').value.trim();
  const maxPlayers = parseInt(document.getElementById('srv-max-input').value, 10) || 20;
  socket.emit('create_and_join_room', {
    name,
    maxPlayers,
    playerInit: {
      pos: { x: 0, y: 1.7, z: 5 },
      yaw: player.yaw,
      pitch: player.pitch,
      weaponId: getActiveItem().id
    }
  });
};

document.getElementById('menu-btn-hud').onclick = exitToMainMenu;

if (socket) {
  socket.on('rooms_list', list => {
    const container = document.getElementById('servers-list');
    if (!Array.isArray(list) || list.length === 0) {
      container.innerHTML = '<p style="color:#aaa;">Активных серверов пока нет. Нажми «Играть» или «Создать сервер».</p>';
      return;
    }
    container.innerHTML = '';
    list.forEach(srv => {
      const row = document.createElement('div');
      row.className = 'server-item';
      const full = srv.playersCount >= srv.maxPlayers;
      row.innerHTML = `
        <div>
          <b>${srv.name}</b><br>
          <span style="font-size:12px;color:#ccc;">Игроков: ${srv.playersCount} / ${srv.maxPlayers}</span>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'join-srv-btn';
      btn.textContent = full ? 'Полон' : 'Войти';
      btn.disabled = full;
      btn.onclick = () => {
        socket.emit('join_room', {
          roomId: srv.id,
          playerInit: {
            pos: { x: 0, y: 1.7, z: 5 },
            yaw: player.yaw,
            pitch: player.pitch,
            weaponId: getActiveItem().id
          }
        });
      };
      row.appendChild(btn);
      container.appendChild(row);
    });
  });

  socket.on('room_error', msg => {
    alert(msg);
  });

  socket.on('joined_room', ({ room, players }) => {
    clearRemotePlayers();
    (players || []).forEach(addRemotePlayer);
    enterGameMode('online', room.name);
  });

  socket.on('player_joined', pData => {
    if (gameMode === 'online') addRemotePlayer(pData);
  });

  socket.on('player_moved', pData => {
    if (gameMode !== 'online') return;
    let rp = remotePlayers.get(pData.id);
    if (!rp) {
      addRemotePlayer(pData);
      rp = remotePlayers.get(pData.id);
    }
    if (!rp) return;
    if (pData.pos) rp.group.position.set(pData.pos.x, 0, pData.pos.z);
    if (typeof pData.yaw === 'number') rp.group.rotation.y = pData.yaw;
    if (typeof pData.hp === 'number') rp.hp = pData.hp;
    if (typeof pData.alive === 'boolean') setRemotePlayerAlive(rp, pData.alive);
    if (pData.weaponId) setRemotePlayerWeapon(rp, pData.weaponId);
  });

  socket.on('player_killed_state', ({ id, alive, hp }) => {
    if (gameMode !== 'online') return;
    const rp = remotePlayers.get(id);
    if (rp) {
      rp.hp = typeof hp === 'number' ? hp : 0;
      setRemotePlayerAlive(rp, Boolean(alive));
    }
  });

  socket.on('player_left', id => {
    removeRemotePlayer(id);
  });

  socket.on('remote_shot', ({ origin, dir, speed, range }) => {
    if (gameMode !== 'online' || !origin || !dir || !speed) return;
    spawnBullet(
      new THREE.Vector3(origin.x, origin.y, origin.z),
      new THREE.Vector3(dir.x, dir.y, dir.z),
      { bulletSpeed: speed, range: range || 300 },
      false
    );
  });

  socket.on('remote_smoke', ({ pos, radius, duration }) => {
    if (gameMode !== 'online' || !pos) return;
    spawnSmokeCloud(new THREE.Vector3(pos.x, pos.y, pos.z), radius || 7.5, duration || 7.5);
  });

  socket.on('remote_flashbang', ({ pos, radius, duration }) => {
    if (gameMode !== 'online' || !pos) return;
    triggerFlashbang(new THREE.Vector3(pos.x, pos.y, pos.z), radius || 14.0, duration || 4.0);
  });

  socket.on('kill_confirmed', ({ reward }) => {
    if (gameMode !== 'online') return;
    playerState.kills += 1;
    playerState.money += reward || 250;
    saveProgress();
    updateHUD();
    showHitMessage(`УБИЙСТВО! +$${reward || 250}`, '#00ff66');
  });

  socket.on('player_died', () => {
    if (gameMode !== 'online' || !playerState.alive) return;
    playerState.alive = false;
    playerState.hp = 0;
    isFiring = false;
    updateHUD();
    showHitMessage('Вас убили! Возрождение через 3 сек...', '#ff4d4d');
    setTimeout(() => {
      if (gameMode === 'online') respawnLocalPlayer();
    }, 3000);
  });
}

// Инвентарь и магазин
let activeShopTab = 'weapons';

function selectSlot(index) {
  if (index < 0 || index >= playerState.inventory.length) return;
  playerState.activeSlot = index;
  saveProgress();
  updateHUD();
  syncPlayerStateNow();
}

function updateHUD() {
  document.getElementById('hp-val').textContent = playerState.hp;
  document.getElementById('money-val').textContent = playerState.money;
  document.getElementById('kills-val').textContent = playerState.kills;
  document.getElementById('shop-money').textContent = playerState.money;

  const activeItem = getActiveItem();
  const ammoEl = document.getElementById('ammo-val');
  if (activeItem.type === 'weapon' && activeItem.id !== 'knife') {
    const a = playerState.ammo[activeItem.id] || { loaded: 0, carried: 0 };
    ammoEl.textContent = activeItem.ammoCarriedMax > 0 ? `${a.loaded} / ${a.carried}` : `${a.loaded}`;
  } else if (activeItem.type === 'grenade') {
    ammoEl.textContent = '1 шт.';
  } else {
    ammoEl.textContent = '∞';
  }

  const invDiv = document.getElementById('inventory');
  invDiv.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slot = document.createElement('div');
    slot.className = 'inv-slot' + (i === playerState.activeSlot ? ' active' : '');
    const id = playerState.inventory[i];
    if (id && ITEMS[id]) {
      const it = ITEMS[id];
      let sub = '';
      if (it.type === 'weapon' && it.id !== 'knife' && playerState.ammo[it.id]) {
        const a = playerState.ammo[it.id];
        sub = `<span class="slot-ammo">${it.ammoCarriedMax > 0 ? `${a.loaded}/${a.carried}` : `${a.loaded}`}</span>`;
      }
      slot.innerHTML = `<span class="slot-num">${i + 1}</span><b>${it.name}</b>${sub}`;
      slot.onclick = () => selectSlot(i);
    } else {
      slot.innerHTML = `<span class="slot-num">${i + 1}</span><span style="color:#555">Пусто</span>`;
    }
    invDiv.appendChild(slot);
  }

  equipItemModel(activeItem.id);
}

const shopModal = document.getElementById('shop-modal');
document.getElementById('shop-btn').onclick = () => {
  renderShop();
  shopModal.style.display = 'block';
};
document.getElementById('close-shop').onclick = () => {
  shopModal.style.display = 'none';
};

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeShopTab = btn.dataset.tab;
    renderShop();
  };
});

function renderShop() {
  document.getElementById('shop-money').textContent = playerState.money;
  const list = document.getElementById('shop-list');
  list.innerHTML = '';

  if (activeShopTab === 'weapons') {
    Object.values(ITEMS).filter(i => i.type === 'weapon').forEach(w => {
      const owned = playerState.inventory.includes(w.id);
      const invFull = playerState.inventory.length >= 6;
      const canAfford = playerState.money >= w.price;

      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `
        <div class="item-info">
          <h3>${w.name} — ${w.price === 0 ? 'Бесплатно' : '$' + w.price}</h3>
          <div class="item-specs">
            Патрон: <b>${w.caliber}</b> | Масса: <b>${w.massKg} кг</b><br>
            ${w.bulletSpeed > 0 ? `Скорость пули: <b>${w.bulletSpeed} м/с</b> | Масса пули: <b>${w.bulletMassG} г</b><br>` : ''}
            Скорострельность: <b>${w.rpm} выстр/мин</b>${w.auto ? ' (авто)' : ' (полуавто)'}<br>
            Урон: Голова <b>${w.dmgHead}</b> | Тело <b>${w.dmgBody}</b> | Ноги <b>${w.dmgLegs}</b>
          </div>
        </div>
      `;

      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      if (owned) { btn.textContent = 'В инвентаре'; btn.disabled = true; }
      else if (invFull) { btn.textContent = 'Нет мест (6/6)'; btn.disabled = true; }
      else if (!canAfford) { btn.textContent = `Нужно $${w.price}`; btn.disabled = true; }
      else {
        btn.textContent = `Купить $${w.price}`;
        btn.onclick = () => {
          playerState.money -= w.price;
          playerState.inventory.push(w.id);
          playerState.activeSlot = playerState.inventory.length - 1;
          saveProgress();
          updateHUD();
          renderShop();
          syncPlayerStateNow();
        };
      }
      card.appendChild(btn);
      list.appendChild(card);
    });
  } else if (activeShopTab === 'grenades') {
    Object.values(ITEMS).filter(i => i.type === 'grenade').forEach(g => {
      const invFull = playerState.inventory.length >= 6;
      const canAfford = playerState.money >= g.price;

      let specText = '';
      if (g.id === 'he_grenade') {
        specText = `Урон: <b>${g.dmgMin}–${g.dmgMax}</b> | Радиус: <b>${g.radius} м</b> | Одноразовая`;
      } else if (g.id === 'smoke_grenade') {
        specText = `Радиус дыма: <b>${g.radius} м</b> | Длительность: <b>${g.duration} сек</b> | Одноразовая`;
      } else if (g.id === 'flashbang') {
        specText = `Ослепляющая граната | Радиус: <b>${g.radius} м</b> | Одноразовая`;
      }

      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `
        <div class="item-info">
          <h3>${g.name} — $${g.price}</h3>
          <div class="item-specs">${specText}</div>
        </div>
      `;

      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      if (invFull) { btn.textContent = 'Нет мест (6/6)'; btn.disabled = true; }
      else if (!canAfford) { btn.textContent = `Нужно $${g.price}`; btn.disabled = true; }
      else {
        btn.textContent = `Купить $${g.price}`;
        btn.onclick = () => {
          playerState.money -= g.price;
          playerState.inventory.push(g.id);
          playerState.activeSlot = playerState.inventory.length - 1;
          saveProgress();
          updateHUD();
          renderShop();
          syncPlayerStateNow();
        };
      }
      card.appendChild(btn);
      list.appendChild(card);
    });
  } else if (activeShopTab === 'ammo') {
    Object.values(ITEMS).filter(i => i.type === 'weapon' && i.id !== 'knife').forEach(w => {
      const a = playerState.ammo[w.id] || { loaded: 0, carried: 0 };
      const isFull = a.loaded >= w.ammoLoadedMax && a.carried >= w.ammoCarriedMax;
      const canAfford = playerState.money >= w.fullAmmoPrice;

      const ammoLine = w.ammoCarriedMax > 0
        ? `В магазине: <b>${a.loaded} / ${w.ammoLoadedMax}</b> | В запасе: <b>${a.carried} / ${w.ammoCarriedMax}</b>`
        : `Готовых патронов: <b>${a.loaded} / ${w.ammoLoadedMax}</b> (без запаса)`;

      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `
        <div class="item-info">
          <h3>${w.name} — Полный БК за $${w.fullAmmoPrice}</h3>
          <div class="item-specs">${ammoLine}<br>Патрон: <b>${w.caliber}</b></div>
        </div>
      `;

      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      if (isFull) { btn.textContent = 'Полный БК'; btn.disabled = true; }
      else if (!canAfford) { btn.textContent = `Нужно $${w.fullAmmoPrice}`; btn.disabled = true; }
      else {
        btn.textContent = `Восст. $${w.fullAmmoPrice}`;
        btn.onclick = () => {
          playerState.money -= w.fullAmmoPrice;
          playerState.ammo[w.id] = {
            loaded: w.ammoLoadedMax,
            carried: w.ammoCarriedMax
          };
          saveProgress();
          updateHUD();
          renderShop();
        };
      }
      card.appendChild(btn);
      list.appendChild(card);
    });
  }
}

document.getElementById('reset-save').onclick = () => {
  localStorage.removeItem(SAVE_KEY);
  playerState = {
    hp: 100,
    alive: true,
    money: 800,
    kills: 0,
    inventory: ['knife'],
    activeSlot: 0,
    ammo: createDefaultAmmoState()
  };
  saveProgress();
  updateHUD();
  renderShop();
  syncPlayerStateNow();
};

updateHUD();

// ================= ГЛАВНЫЙ ИГРОВОЙ ЦИКЛ =================
let prevTime = performance.now();
let lastNetSync = 0;

function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  const dt = Math.min((now - prevTime) / 1000, 0.05);
  prevTime = now;

  if (gameMode) {
    const activeItem = getActiveItem();

    if (playerState.alive && isFiring && activeItem.type === 'weapon' && activeItem.auto) {
      tryShoot();
    }

    if (recoilAnim > 0) {
      recoilAnim = Math.max(0, recoilAnim - dt * 8);
      if (activeItem.id === 'knife') {
        weaponHolder.position.z = -0.45 - Math.sin(recoilAnim * Math.PI) * 0.25;
        weaponHolder.rotation.x = -Math.sin(recoilAnim * Math.PI) * 0.5;
      } else {
        weaponHolder.position.z = -0.45 + recoilAnim * 0.07;
        weaponHolder.rotation.x = recoilAnim * 0.14;
      }
    }

    if (playerState.alive) {
      const moveSpeed = Math.max(4.8, 8.2 - activeItem.massKg * 0.34);

      let forwardInput = -moveInput.y;
      let rightInput = moveInput.x;
      if (keys['KeyW']) forwardInput += 1;
      if (keys['KeyS']) forwardInput -= 1;
      if (keys['KeyD']) rightInput += 1;
      if (keys['KeyA']) rightInput -= 1;

      const sinY = Math.sin(player.yaw);
      const cosY = Math.cos(player.yaw);

      const vx = (-sinY * forwardInput + cosY * rightInput) * moveSpeed;
      const vz = (-cosY * forwardInput - sinY * rightInput) * moveSpeed;

      const nextX = player.pos.x + vx * dt;
      const nextZ = player.pos.z + vz * dt;
      if (!checkCollision(nextX, player.pos.z)) player.pos.x = nextX;
      if (!checkCollision(player.pos.x, nextZ)) player.pos.z = nextZ;

      player.velY -= 18 * dt;
      player.pos.y += player.velY * dt;
      if (player.pos.y <= 1.7) {
        player.pos.y = 1.7;
        player.velY = 0;
        player.onGround = true;
      }
    }

    camera.position.copy(player.pos);
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;

    if (gameMode === 'online' && socket && now - lastNetSync > 50) {
      lastNetSync = now;
      syncPlayerStateNow();
    }
  }

  // Симуляция полёта пуль
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    const stepDist = b.speed * dt;
    const nextPos = b.pos.clone().addScaledVector(b.dir, stepDist);

    let hitSomething = false;
    raycaster.set(b.pos, b.dir);
    raycaster.far = stepDist;
    const wallHits = raycaster.intersectObjects(obstacles.map(o => o.mesh), false);
    const wallDist = wallHits.length > 0 ? wallHits[0].distance : Infinity;

    if (b.isLocal && gameMode) {
      raycaster.set(b.pos, b.dir);
      raycaster.far = Math.min(stepDist, wallDist);
      const targetHits = raycaster.intersectObjects(activeTargetMeshes(), false);
      if (targetHits.length > 0) {
        handleHitTarget(targetHits[0].object.userData, b.weapon);
        hitSomething = true;
      }
    }

    if (!hitSomething && wallHits.length > 0) {
      hitSomething = true;
    }

    b.pos.copy(nextPos);
    b.mesh.position.copy(b.pos);
    b.traveled += stepDist;

    if (hitSomething || b.traveled > b.weapon.range || b.pos.y < 0) {
      scene.remove(b.mesh);
      bullets.splice(i, 1);
    }
  }

  // Симуляция гранат
  for (let i = activeGrenades.length - 1; i >= 0; i--) {
    const g = activeGrenades[i];
    g.vel.y -= 18 * dt;
    g.pos.addScaledVector(g.vel, dt);

    if (g.pos.y <= 0.14) {
      g.pos.y = 0.14;
      g.vel.y = -g.vel.y * 0.35;
      g.vel.x *= 0.7;
      g.vel.z *= 0.7;
    }

    g.mesh.position.copy(g.pos);
    g.fuse -= dt;

    if (g.fuse <= 0) {
      scene.remove(g.mesh);
      if (g.item.id === 'he_grenade') {
        detonateHE(g.pos, g.item);
      } else if (g.item.id === 'smoke_grenade') {
        spawnSmokeCloud(g.pos, g.item.radius, g.item.duration);
        if (gameMode === 'online' && socket) {
          socket.emit('spawn_smoke', {
            pos: { x: g.pos.x, y: g.pos.y, z: g.pos.z },
            radius: g.item.radius,
            duration: g.item.duration
          });
        }
      } else if (g.item.id === 'flashbang') {
        triggerFlashbang(g.pos, g.item.radius, g.item.duration);
        if (gameMode === 'online' && socket) {
          socket.emit('trigger_flash', {
            pos: { x: g.pos.x, y: g.pos.y, z: g.pos.z },
            radius: g.item.radius,
            duration: g.item.duration
          });
        }
      }
      activeGrenades.splice(i, 1);
    }
  }

  // Очистка дыма
  for (let i = smokeClouds.length - 1; i >= 0; i--) {
    if (now >= smokeClouds[i].expiresAt) {
      scene.remove(smokeClouds[i].group);
      smokeClouds.splice(i, 1);
    }
  }

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
</script>
</body>
</html>
