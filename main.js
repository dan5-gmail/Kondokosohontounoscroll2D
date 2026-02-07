// ===== 初期設定 =====
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

ctx.font = "16px sans-serif";

let lastTime = 0;

// ===== キー入力 =====
const keys = {};

window.addEventListener("keydown", e => {
  keys[e.key] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key] = false;
});

// ===== プレイヤー =====
const player = {
  x: 100,
  y: 330,
  w: 40,
  h: 40,
  speed: 300
};

// ===== 地面 =====
const ground = {
  y: 380,
  h: 70
};

// ===== カメラ（スクロール） =====
let scrollX = 0;

// ===== メインループ =====
function loop(time) {
  const dt = (time - lastTime) / 1000;
  lastTime = time;

  update(dt);
  draw();

  requestAnimationFrame(loop);
}

// ===== 更新処理 =====
function update(dt) {

  // → 右移動
  if (keys["ArrowRight"]) {
    if (player.x > canvas.width / 2) {
      scrollX += player.speed * dt;
    } else {
      player.x += player.speed * dt;
    }
  }

  // ← 左移動（修正済み）
  if (keys["ArrowLeft"]) {
    if (scrollX > 0) {
      scrollX -= player.speed * dt;
    } else {
      player.x -= player.speed * dt;
    }
  }
}

// ===== 描画処理 =====
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 地面
  ctx.fillStyle = "#555";
  ctx.fillRect(-scrollX, ground.y, 3000, ground.h);

  // プレイヤー
  ctx.fillStyle = "#4af";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // デバッグ表示
  ctx.fillStyle = "#fff";
  ctx.fillText("scrollX : " + Math.floor(scrollX), 10, 20);
}

// ===== 開始 =====
requestAnimationFrame(loop);