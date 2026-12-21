
// ------------------------------------
// MOBILE NAVIGATION
// ------------------------------------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// ------------------------------------
// SCROLL PROGRESS
// ------------------------------------
const progress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percentage}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// ------------------------------------
// REVEAL SECTIONS WHEN SCROLLING
// ------------------------------------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// ------------------------------------
// HERO ROLE TYPING EFFECT
// ------------------------------------
const roleElement = document.getElementById("typedRole");
const roles = [
  "AI/ML Developer",
  "Aspiring Machine Learning Engineer",
  "Building Ideas with Code"
];

let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    characterIndex++;
    roleElement.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex >= currentRole.length) {
      deleting = true;
      setTimeout(typeRole, 1600);
      return;
    }
  } else {
    characterIndex--;
    roleElement.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 35 : 75);
}

setTimeout(typeRole, 1800);

// ------------------------------------
// DEV DNA CODE TABS
// ------------------------------------
const codeContent = {
  profile: `const humaira = {
  role: "BE Student",
  interest: ["AI", "Machine Learning"],
  learning: ["Python", "C", "Web Development"],
  mindset: "Learn. Build. Improve.",
  status: "Growing every day"
};`,

  python: `# a little progress, every day

topics = [
    "Programming fundamentals",
    "Problem solving",
    "Python practice",
    "Exploring machine learning"
]

for topic in topics:
    print("Learning:", topic)`,

  vision: `const nextChapter = {
  keepLearning: true,
  buildProjects: true,
  exploreAI: true,
  improveEveryDay: true
};

console.log("The journey continues ✳");`
};

const editorCode = document.getElementById("editorCode");
const editorTabs = document.querySelectorAll(".editor-tab");

function showCode(file) {
  editorCode.textContent = codeContent[file];
  editorTabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.file === file);
  });
}

editorTabs.forEach(tab => {
  tab.addEventListener("click", () => showCode(tab.dataset.file));
});

showCode("profile");

// ------------------------------------
// FOOTER YEAR
// ------------------------------------
document.getElementById("footerYear").textContent = new Date().getFullYear();

// ------------------------------------
// INTERACTIVE AMBIENT PARTICLES
// ------------------------------------
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let width = window.innerWidth;
let height = window.innerHeight;
let particles = [];
let pointer = { x: -1000, y: -1000 };
let scrollAmount = 0;
let ripples = [];
let keyPulse = 0;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  createParticles();
}

function createParticles() {
  const amount = Math.min(65, Math.max(25, Math.floor(width / 19)));

  particles = Array.from({ length: amount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.7 + 0.5,
    speedX: (Math.random() - 0.5) * 0.28,
    speedY: (Math.random() - 0.5) * 0.28,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    if (!reduceMotion) {
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.phase += 0.012;

      if (particle.x < 0 || particle.x > width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > height) particle.speedY *= -1;
    }

    const pulse = 0.65 + Math.sin(particle.phase) * 0.2;
    const dx = pointer.x - particle.x;
    const dy = pointer.y - particle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // A tiny attraction towards the cursor.
    if (!reduceMotion && distance < 125 && distance > 0) {
      particle.x -= dx / distance * 0.18;
      particle.y -= dy / distance * 0.18;
    }

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(93, 224, 185, ${pulse * 0.48})`;
    ctx.fill();

    // Connect nearby particles with faint lines.
    for (let j = index + 1; j < particles.length; j++) {
      const other = particles[j];
      const lineX = particle.x - other.x;
      const lineY = particle.y - other.y;
      const lineDistance = Math.sqrt(lineX * lineX + lineY * lineY);

      if (lineDistance < 105) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle = `rgba(50, 214, 176, ${0.09 * (1 - lineDistance / 105)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
  });

  // Mouse glow.
  if (pointer.x > 0 && pointer.y > 0) {
    const glow = ctx.createRadialGradient(
      pointer.x, pointer.y, 0,
      pointer.x, pointer.y, 145
    );
    glow.addColorStop(0, "rgba(50, 214, 176, 0.075)");
    glow.addColorStop(1, "rgba(50, 214, 176, 0)");

    ctx.fillStyle = glow;
    ctx.fillRect(pointer.x - 145, pointer.y - 145, 290, 290);
  }

  // Click and touch ripples.
  ripples = ripples.filter(ripple => ripple.life > 0);

  ripples.forEach(ripple => {
    ripple.radius += 1.7;
    ripple.life -= 0.018;

    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(50, 214, 176, ${ripple.life * 0.65})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Small keyboard reaction near the bottom of the screen.
  if (keyPulse > 0) {
    ctx.beginPath();
    ctx.arc(width / 2, height - 45, 9 + (1 - keyPulse) * 20, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(243, 201, 139, ${keyPulse * 0.35})`;
    ctx.stroke();
    keyPulse = Math.max(0, keyPulse - 0.025);
  }

  if (!reduceMotion) requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", event => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
}, { passive: true });

window.addEventListener("mouseleave", () => {
  pointer.x = -1000;
  pointer.y = -1000;
});

window.addEventListener("click", event => {
  ripples.push({
    x: event.clientX,
    y: event.clientY,
    radius: 3,
    life: 1
  });
});

window.addEventListener("touchstart", event => {
  const touch = event.touches[0];
  if (touch) {
    pointer.x = touch.clientX;
    pointer.y = touch.clientY;
    ripples.push({
      x: touch.clientX,
      y: touch.clientY,
      radius: 3,
      life: 1
    });
  }
}, { passive: true });

window.addEventListener("touchend", () => {
  pointer.x = -1000;
  pointer.y = -1000;
}, { passive: true });

window.addEventListener("keydown", event => {
  // Ignore modifier keys and typing inside form fields.
  const target = event.target;
  const isTyping = target && (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );

  if (!isTyping && !event.ctrlKey && !event.altKey && !event.metaKey) {
    keyPulse = 1;
  }
});

window.addEventListener("scroll", () => {
  scrollAmount = window.scrollY;
}, { passive: true });

resizeCanvas();
drawParticles();
