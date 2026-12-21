
// YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// SCROLL PROGRESS
const progressBar = document.getElementById("scrollProgress");

function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// REVEAL ON SCROLL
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

// DEV DNA TABS
const codeSamples = {
  profile: `<span class="code-purple">name</span> = <span class="code-gold">"Humaira Afsheen"</span>
<span class="code-purple">focus</span> = [<span class="code-gold">"Programming"</span>, <span class="code-gold">"AI/ML"</span>]
<span class="code-purple">mindset</span> = <span class="code-gold">"Learn by building"</span>
<span class="code-purple">status</span> = <span class="code-gold">"Always improving"</span>`,
  learning: `<span class="code-purple">topics</span> = [<span class="code-gold">"Python"</span>, <span class="code-gold">"C"</span>]
<span class="code-purple">practice</span> = <span class="code-gold">"Every day, one step"</span>
<span class="code-purple">method</span> = <span class="code-gold">"Try → Learn → Improve"</span>
<span class="code-purple">keep_going</span> = <span class="code-gold">True</span>`,
  vision: `<span class="code-purple">const</span> direction = <span class="code-gold">"AI + creativity"</span>;
<span class="code-purple">const</span> goal = <span class="code-gold">"Build useful things"</span>;
<span class="code-purple">function</span> nextChapter() {
  <span class="code-purple">return</span> learn() + build();
}`
};

document.querySelectorAll(".code-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".code-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("codeContent").innerHTML = codeSamples[tab.dataset.file];
  });
});

// INTERACTIVE AURORA BACKGROUND
const canvas = document.getElementById("auroraCanvas");
const ctx = canvas.getContext("2d");
const glow = document.getElementById("cursorGlow");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let width = window.innerWidth;
let height = window.innerHeight;
let particles = [];
let pointer = { x: -1000, y: -1000 };
let ripples = [];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(75, Math.floor(width / 17));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + .5,
    vx: (Math.random() - .5) * .25,
    vy: (Math.random() - .5) * .25,
    phase: Math.random() * Math.PI * 2
  }));
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function addRipple(x, y) {
  ripples.push({ x, y, radius: 2, alpha: .65 });
  if (ripples.length > 8) ripples.shift();
}

window.addEventListener("pointermove", event => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  glow.style.left = pointer.x + "px";
  glow.style.top = pointer.y + "px";
}, { passive: true });

window.addEventListener("pointerdown", event => {
  addRipple(event.clientX, event.clientY);
});

window.addEventListener("keydown", event => {
  if (event.key.length === 1 || event.key === "Enter") {
    addRipple(width * (.3 + Math.random() * .4), height * (.3 + Math.random() * .4));
  }
});

function drawAurora() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;

    const dx = pointer.x - particle.x;
    const dy = pointer.y - particle.y;
    const distance = Math.hypot(dx, dy);

    if (distance < 140 && distance > 0) {
      particle.x -= dx / distance * .25;
      particle.y -= dy / distance * .25;
    }

    const pulse = 0.55 + Math.sin(Date.now() * .001 + particle.phase) * .2;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(80,230,185,${pulse})`;
    ctx.fill();

    // Connect nearby particles
    for (let j = index + 1; j < particles.length; j++) {
      const other = particles[j];
      const gap = Math.hypot(particle.x - other.x, particle.y - other.y);

      if (gap < 105) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle = `rgba(50,214,176,${(1 - gap / 105) * .13})`;
        ctx.lineWidth = .7;
        ctx.stroke();
      }
    }
  });

  ripples = ripples.filter(ripple => ripple.alpha > .02);
  ripples.forEach(ripple => {
    ripple.radius += 1.5;
    ripple.alpha *= .96;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(50,214,176,${ripple.alpha})`;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  });

  if (!reducedMotion) requestAnimationFrame(drawAurora);
}

if (reducedMotion) {
  particles.forEach(particle => {
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(80,230,185,.5)";
    ctx.fill();
  });
} else {
  drawAurora();
}

// GITHUB CONTRIBUTION GRAPH
async function loadJourneyGraph() {
  const chart = document.getElementById("journeyChart");
  const tooltip = document.getElementById("journeyTooltip");
  const status = document.getElementById("journeyStatus");
  if (!chart) return;

  const graph = chart.getContext("2d");
  let points = [];

  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/humairaafsheen?y=last"
    );

    if (!response.ok) throw new Error("Contribution service unavailable");

    const data = await response.json();
    const allDays = data.contributions || [];
    const latest = allDays.slice(-90);

    if (!latest.length) throw new Error("No contribution data returned");

    const total = latest.reduce((sum, day) => sum + day.count, 0);
    const active = latest.filter(day => day.count > 0).length;

    document.getElementById("journeyTotal").textContent = total;
    document.getElementById("journeyActive").textContent = active;
    status.textContent = "Public GitHub activity · Latest 90 days";

    function drawGraph() {
      const box = chart.getBoundingClientRect();
      if (!box.width) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      chart.width = box.width * ratio;
      chart.height = box.height * ratio;
      graph.setTransform(ratio, 0, 0, ratio, 0, 0);

      const w = box.width;
      const h = box.height;
      const pad = { left: 8, right: 8, top: 12, bottom: 24 };
      const plotW = w - pad.left - pad.right;
      const plotH = h - pad.top - pad.bottom;
      const max = Math.max(1, ...latest.map(day => day.count));
      const step = plotW / latest.length;

      graph.clearRect(0, 0, w, h);

      // Grid lines
      graph.strokeStyle = "rgba(184,243,217,.11)";
      graph.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        const y = pad.top + plotH * i / 3;
        graph.beginPath();
        graph.moveTo(pad.left, y);
        graph.lineTo(w - pad.right, y);
        graph.stroke();
      }

      points = [];

      latest.forEach((day, index) => {
        const x = pad.left + index * step + step / 2;
        const barHeight = day.count === 0 ? 2 : Math.max(3, day.count / max * plotH);
        const y = pad.top + plotH - barHeight;
        const barWidth = Math.max(1.5, step * .62);

        const gradient = graph.createLinearGradient(0, y, 0, pad.top + plotH);
        gradient.addColorStop(0, "#b8f3d9");
        gradient.addColorStop(.45, "#32d6b0");
        gradient.addColorStop(1, "rgba(50,214,176,.18)");

        graph.fillStyle = gradient;
        graph.beginPath();
        graph.roundRect(x - barWidth / 2, y, barWidth, barHeight, 3);
        graph.fill();

        points.push({ x, y, day });
      });

      // Smooth connecting activity line
      graph.beginPath();
      points.forEach((point, index) => {
        if (index === 0) graph.moveTo(point.x, point.y);
        else graph.lineTo(point.x, point.y);
      });
      graph.strokeStyle = "rgba(243,201,139,.8)";
      graph.lineWidth = 1.5;
      graph.stroke();

      // Month markers
      graph.fillStyle = "#91aaa2";
      graph.font = "10px monospace";
      latest.forEach((day, index) => {
        if (day.date.endsWith("-01")) {
          const label = new Date(day.date + "T00:00:00")
            .toLocaleString("en", { month: "short" });
          graph.fillText(label, pad.left + index * step, h - 5);
        }
      });
    }

    drawGraph();
    window.addEventListener("resize", drawGraph);

    chart.addEventListener("pointermove", event => {
      if (!points.length) return;
      const rect = chart.getBoundingClientRect();
      const x = event.clientX - rect.left;

      const point = points.reduce((best, item) =>
        Math.abs(item.x - x) < Math.abs(best.x - x) ? item : best
      );

      const date = new Date(point.day.date + "T00:00:00")
        .toLocaleDateString("en", {
          day: "numeric", month: "short", year: "numeric"
        });

      tooltip.innerHTML = `<strong>${point.day.count}</strong> contributions · ${date}`;
      tooltip.style.display = "block";
      tooltip.style.left = Math.min(x + 8, rect.width - 155) + "px";
      tooltip.style.top = "5px";
    });

    chart.addEventListener("pointerleave", () => {
      tooltip.style.display = "none";
    });

  } catch (error) {
    status.textContent = "Activity data couldn't load right now. Please try again later.";
    console.error("GitHub activity graph:", error);
  }
}

loadJourneyGraph();
