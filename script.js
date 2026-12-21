
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuToggle.addEventListener("click", () => {
  siteNav.classList.toggle("open");
  menuToggle.textContent = siteNav.classList.contains("open") ? "✕" : "☰";
});

// Scroll progress
const progressLine = document.getElementById("progressLine");

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressLine.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Cursor glow
const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

// Interactive code panel
const codeSamples = {
  profile: `const name = "Humaira Afsheen";
const focus = ["Programming", "AI / ML"];
const mindset = "Learn by building";
const status = "Always improving";`,

  learning: `topics = ["Python", "C", "Web basics"]
method = "Try → Learn → Improve"
progress = "one step at a time"
keep_going = True`,

  vision: `A little curiosity.
A lot of practice.
Ideas worth exploring.
Things worth building.`
};

const codeContent = document.getElementById("codeContent");
codeContent.textContent = codeSamples.profile;

document.querySelectorAll(".code-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".code-tab").forEach(item =>
      item.classList.remove("active")
    );

    tab.classList.add("active");
    codeContent.textContent = codeSamples[tab.dataset.file];
  });
});

