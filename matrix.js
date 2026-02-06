// ===============================
// MATRIX BACKGROUND
// ===============================
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const chars =
  "アイウエオカキクコサシスセソタチツテトナニヌネノ" +
  "ハヒフヘホマミムメモヤユヨラリルレロワヲン" +
  "ガギグゲゴザジズゼゾダヂヅデドバビブベボ" +
  "パピプペポ+-*/:<>-_[]{}?$%&''`!€#@§ˆ≠=|" +
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize = 16;
let drops = [];
let isResizing = false;

function resize() {
  isResizing = true;
  const oldDrops = drops.slice();

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const newColumns = Math.floor(canvas.width / fontSize);
  const newDrops = [];

  for (let i = 0; i < newColumns; i++) {
    newDrops[i] =
      oldDrops[i] !== undefined
        ? oldDrops[i]
        : Math.random() * (canvas.height / fontSize);
  }

  drops = newDrops;
  isResizing = false;
}

resize();
window.addEventListener("resize", resize);

function draw() {
  if (isResizing) return;

  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgb(0, 255, 0)";
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(draw, 40);