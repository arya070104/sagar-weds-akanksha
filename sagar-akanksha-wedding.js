const byId = (id) => document.getElementById(id);

const gate = byId('gate');
const enterButton = byId('enter');
const music = byId('music');
const localMusic = byId('localMusic');
const musicSource = 'https://www.youtube.com/embed/MVZm8bWnUV8?autoplay=1&mute=0&controls=0&loop=1&playlist=MVZm8bWnUV8&playsinline=1&rel=0&origin=https%3A%2F%2Farya070104.github.io';

function startYoutube(restart = false) {
  if (restart || !music.src) music.src = musicSource;
}

function startMusic(restart = false) {
  localMusic.play().then(() => {
    music.removeAttribute('src');
  }).catch(() => startYoutube(restart));
}

startMusic();
enterButton.addEventListener('click', () => {
  startMusic(true);
  if ('vibrate' in navigator) navigator.vibrate(30);
  gate.classList.add('open');
  document.body.classList.remove('cover-active');
  window.setTimeout(() => { gate.hidden = true; }, 1200);
});

const dateButton = byId('dateReveal');
const dateText = byId('dateText');
const countdown = byId('count');
const inviteDetails = byId('inviteDetails');
let countdownTimer;

function updateCountdown() {
  let seconds = Math.max(0, Math.floor((new Date('2027-02-12T19:00:00+05:30') - Date.now()) / 1000));
  const units = [['days', 86400], ['hours', 3600], ['minutes', 60], ['seconds', 1]];
  countdown.innerHTML = units.map(([label, size]) => {
    const value = Math.floor(seconds / size);
    seconds %= size;
    return `<div><b>${value}</b>${label}</div>`;
  }).join('');
}

dateButton.addEventListener('click', () => {
  dateButton.hidden = true;
  dateText.hidden = false;
  dateText.classList.add('date-visible');
  dateButton.setAttribute('aria-expanded', 'true');
  inviteDetails.hidden = false;
  countdown.hidden = false;
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
});

// Keep the celebration canvas idle until the guest asks for flowers.
const canvas = byId('c');
const context = canvas.getContext('2d', { alpha: true });
let width = 0;
let height = 0;
let framePending = false;
const particles = [];
const palette = ['#ffb21a', '#f26a0a', '#e8435f', '#fff0b8'];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function drawBurst() {
  framePending = false;
  context.clearRect(0, 0, width, height);

  for (let index = particles.length - 1; index >= 0; index -= 1) {
    const particle = particles[index];
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.08;
    particle.vx *= 0.98;
    particle.life -= 0.025;
    if (particle.life <= 0) {
      particles.splice(index, 1);
      continue;
    }
    context.globalAlpha = particle.life;
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  if (particles.length) framePending = requestAnimationFrame(drawBurst);
}

function burst(x, y, amount = 28) {
  for (let index = 0; index < amount; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      life: 1,
      radius: 1.5 + Math.random() * 2.5,
      color: palette[index % palette.length],
    });
  }
  if (!framePending) framePending = requestAnimationFrame(drawBurst);
}

function showerFlowers() {
  burst(width * 0.5, height * 0.42, 36);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });
byId('shower').addEventListener('click', showerFlowers);

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactScreen = window.matchMedia('(max-width: 600px)').matches;
if (!motionPreference.matches && !compactScreen && 'IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('main section').forEach((section) => observer.observe(section));
}
