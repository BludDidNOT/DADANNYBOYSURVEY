// --- Quiz logic ---
document.getElementById('submitBtn').addEventListener('click', checkAnswers);

function checkAnswers() {
  let name = document.getElementById("Name").value;
  let subject = document.getElementById("subject").value;
  let IQ = document.getElementById("IQ").value;
  let Geography = document.getElementById("Geography").value;
  let nickname = document.getElementById("nickname").value;
  let message = document.getElementById("message");

  if ((subject.includes("a") || subject.includes("m")) &&
      IQ === "-3/7" &&
      Geography === "columbus") {
    message.textContent = "YOU ARE SIGMA AND YOU ARE QUALIFIED 💪";
    message.className = "success";
  } else {
    message.textContent = "Try again 😔";
    message.className = "error";
  }
}

// --- Particle background ---
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const colors = ['#00ffff', '#ff00ff', '#ffff00', '#ff0080'];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < 120; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

initParticles();
animateParticles();
