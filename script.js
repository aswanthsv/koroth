// 1. Typing effect
const phrases = ["I build things for the web.", "Simple. Fast. Static.", "Hosted for free."];
const typingEl = document.getElementById("typing");
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  typingEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1500); }
  else { deleting = false; p = (p + 1) % phrases.length; }
  setTimeout(type, deleting ? 40 : 80);
}
type();

// 2. Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.12}s`;
  observer.observe(el);
});

// 3. Particle background
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let particles = [];
const mouse = { x: null, y: null };

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const count = Math.min(100, Math.floor((innerWidth * innerHeight) / 15000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
  }));
}
addEventListener("resize", resize);
addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize();

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const a of particles) {
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    ctx.fillStyle = "rgba(124, 92, 255, 0.8)";
    ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, Math.PI * 2); ctx.fill();

    for (const b of particles) {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(0, 212, 255, ${0.15 * (1 - d / 120)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    if (mouse.x !== null) {
      const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (d < 150) {
        ctx.strokeStyle = `rgba(124, 92, 255, ${0.4 * (1 - d / 150)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();

// 4. Footer year
document.getElementById("year").textContent = new Date().getFullYear();
