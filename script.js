
// ======================================
// HUMaira AFSHEEN — INTERACTIVE PORTFOLIO
// ======================================

// 1. NEURAL NETWORK BACKGROUND

const canvas = document.getElementById("neural-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: -1000, y: -1000 };
let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * dpr;
  canvas.height = canvasHeight * dpr;
  canvas.style.width = canvasWidth + "px";
  canvas.style.height = canvasHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(
    100,
    Math.floor((canvasWidth * canvasHeight) / 11500)
  );

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    radius: Math.random() * 1.6 + 0.6
  }));
}

function animateNetwork() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
    if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;

    const dx = mouse.x - p.x;
    const dy = mouse.y - p.y;
    const distanceToMouse = Math.hypot(dx, dy);

    if (distanceToMouse < 140) {
      p.x -= dx * 0.0008;
      p.y -= dy * 0.0008;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(190, 164, 255, 0.8)";
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const other = particles[j];
      const dx2 = p.x - other.x;
      const dy2 = p.y - other.y;
      const distance = Math.hypot(dx2, dy2);

      if (distance < 115) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(other.x, other.y);

        ctx.strokeStyle =
          `rgba(144, 113, 230, ${0.16 * (1 - distance / 115)})`;

        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }

    if (distanceToMouse < 150) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle =
        `rgba(117, 223, 255, ${0.3 * (1 - distanceToMouse / 150)})`;
      ctx.stroke();
    }
  }

  requestAnimationFrame(animateNetwork);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateNetwork();


// 2. MOUSE SPARKLES

let lastSpark = 0;

document.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;

  const now = Date.now();

  if (now - lastSpark < 55 || Math.random() > 0.45) return;

  lastSpark = now;

  const spark = document.createElement("span");
  spark.className = "mouse-spark";
  spark.style.left = event.clientX + "px";
  spark.style.top = event.clientY + "px";

  document.body.appendChild(spark);

  setTimeout(() => spark.remove(), 700);
});


// 3. CLICK RIPPLE

document.addEventListener("click", (event) => {
  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.left = event.clientX + "px";
  ripple.style.top = event.clientY + "px";

  document.body.appendChild(ripple);

  setTimeout(() => ripple.remove(), 700);
});


// 4. KEYBOARD INTERACTION

const toast = document.getElementById("interactionToast");
let toastTimer;

document.addEventListener("keydown", (event) => {
  const target = event.target;

  const isTyping =
    target.matches("input, textarea, select") ||
    target.isContentEditable;

  if (isTyping || event.ctrlKey || event.altKey || event.metaKey) return;

  if (event.key.length === 1) {
    toast.textContent = "✦ Every keystroke builds something.";
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 1200);
  }
});


// 5. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


// 6. SCROLL PROGRESS

const progress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const totalHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;

  progress.style.width = percentage + "%";
});


// 7. REVEAL ON SCROLL

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// 8. ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => sectionObserver.observe(section));


// 9. TYPING ROLE ANIMATION

const roleElement = document.getElementById("typedRole");

const roles = [
  "Aspiring AI/ML Engineer",
  "Programming Enthusiast",
  "Creative Problem Solver",
  "Future Technology Builder"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    roleElement.textContent =
      currentRole.substring(0, characterIndex + 1);
    characterIndex++;

    if (characterIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  } else {
    roleElement.textContent =
      currentRole.substring(0, characterIndex - 1);
    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 35 : 75);
}

setTimeout(typeRole, 1200);


// 10. CODE STUDIO

const codeSnippets = {
  python: `class Humaira:
    role = "AIML Student"
    mindset = "Learn. Build. Improve."

    def create(self):
        return "Meaningful solutions"

me = Humaira()
print(me.create())`,

  javascript: `const myJourney = {
  passion: "Technology",
  interests: ["AI", "ML", "Web"],
  process: ["Learn", "Build", "Improve"]
};

console.log("The journey begins!");`,

  c: `#include <stdio.h>

int main() {
    printf("Keep learning!\\n");
    printf("Keep building!\\n");

    return 0;
}`
};

const codeDisplay = document.getElementById("codeDisplay");
const lineNumbers = document.getElementById("lineNumbers");
const codeTabs = document.querySelectorAll(".code-tab");
let activeCode = "python";

function showCode(language) {
  activeCode = language;
  const snippet = codeSnippets[language];

  codeDisplay.textContent = snippet;

  const lineCount = snippet.split("\n").length;
  lineNumbers.innerHTML = Array.from(
    { length: lineCount },
    (_, i) => i + 1
  ).join("<br>");

  codeTabs.forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.code === language
    );
  });
}

codeTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    showCode(tab.dataset.code);
  });
});

showCode("python");

document.getElementById("copyCode").addEventListener("click", async () => {
  const button = document.getElementById("copyCode");

  try {
    await navigator.clipboard.writeText(codeSnippets[activeCode]);
    button.textContent = "Copied ✓";
  } catch {
    button.textContent = "Select code to copy";
  }

  setTimeout(() => {
    button.textContent = "Copy code ⧉";
  }, 1600);
});


// 11. INTERACTIVE NEURON DEMO

const inputRange = document.getElementById("inputRange");
const weightRange = document.getElementById("weightRange");
const biasRange = document.getElementById("biasRange");

const inputValue = document.getElementById("inputValue");
const weightValue = document.getElementById("weightValue");
const biasValue = document.getElementById("biasValue");

const outputValue = document.getElementById("outputValue");
const weightedSum = document.getElementById("weightedSum");
const diagramInput = document.getElementById("diagramInput");

function sigmoid(value) {
  return 1 / (1 + Math.exp(-value));
}

function updateNeuron() {
  const input = Number(inputRange.value);
  const weight = Number(weightRange.value);
  const bias = Number(biasRange.value);

  const sum = input * weight + bias;
  const output = sigmoid(sum);

  inputValue.textContent = input.toFixed(2);
  weightValue.textContent = weight.toFixed(2);
  biasValue.textContent = bias.toFixed(2);

  diagramInput.textContent = input.toFixed(2);
  weightedSum.textContent = sum.toFixed(3);
  outputValue.textContent = output.toFixed(3);
}

[inputRange, weightRange, biasRange].forEach(slider => {
  slider.addEventListener("input", updateNeuron);
});

updateNeuron();


// 12. FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();
