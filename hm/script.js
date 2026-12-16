const canvas = document.querySelector("#confetti-canvas");
const context = canvas.getContext("2d");
const colors = ["#d7788f", "#efbd8b", "#9d87ad", "#e7a8a4", "#e7cf91"];
let confetti = [];
let animationFrame;

function resizeCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function animateConfetti() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confetti = confetti.filter((piece) => piece.y < window.innerHeight + 20);

  for (const piece of confetti) {
    piece.x += piece.speedX;
    piece.y += piece.speedY;
    piece.rotation += piece.spin;
    piece.speedY += 0.045;
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);
    context.fillStyle = piece.color;
    context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
    context.restore();
  }

  if (confetti.length) {
    animationFrame = requestAnimationFrame(animateConfetti);
  } else {
    cancelAnimationFrame(animationFrame);
  }
}

function celebrate() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const message = document.querySelector("#surprise-message");
  const button = document.querySelector("#surprise-button");

  message.hidden = false;
  button.setAttribute("aria-expanded", "true");
  message.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });

  if (reducedMotion) return;

  resizeCanvas();
  confetti = Array.from({ length: 115 }, () => ({
    x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 160,
    y: window.innerHeight * 0.32 - Math.random() * 100,
    speedX: (Math.random() - 0.5) * 7,
    speedY: Math.random() * -5 - 2,
    size: Math.random() * 7 + 4,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.18,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
  cancelAnimationFrame(animationFrame);
  animateConfetti();
}

document.querySelector("#surprise-button").addEventListener("click", celebrate);
