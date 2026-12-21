
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

$$(".navbar nav a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Scroll progress
const progress = $("#progress");

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Reveal sections on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(element => revealObserver.observe(element));

// Typing role
const roleElement = $("#typedRole");
const roles = [
  "Aspiring AI/ML Engineer",
  "Learning by building",
  "Programming enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];

  charIndex += deleting ? -1 : 1;
  roleElement.textContent = current.slice(0, charIndex);

  let delay = deleting ? 38 : 75;

  if (!deleting && charIndex === current.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeRole, delay);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(typeRole, 800);
}

// Developer snapshot tabs
const snapshotData = {
  intro: {
    label: "A QUICK INTRO",
    title: "Curious mind.<br>Builder in progress.",
    text: "First-year BE student finding my feet in AI/ML and software development.",
    tags: ["✿ Student", "✿ Beginner builder"]
  },
  learning: {
    label: "ON MY LEARNING LIST",
    title: "Foundations first.<br>Possibilities next.",
    text: "Strengthening Python, programming fundamentals and the concepts behind AI and machine learning.",
    tags: ["✿ Python", "✿ AI / ML basics"]
  },
  building: {
    label: "CURRENT PROJECTS",
    title: "Small steps.<br>Real practice.",
    text: "Modern Calc is one of my learning projects. Expense Tracker is currently in progress.",
    tags: ["✿ Modern Calc", "✿ Expense Tracker"]
  },
  tools: {
    label: "TOOLS IN MY TOOLBOX",
    title: "A growing set<br>of skills.",
    text: "Python, C, HTML, CSS and JavaScript — learning, practising and improving along the way.",
    tags: ["✿ Programming", "✿ Web development"]
  }
};

const snapshotContent = $("#snapshotContent");

$$(".snap-tab").forEach(button => {
  button.addEventListener("click", () => {
    $$(".snap-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");

    const data = snapshotData[button.dataset.tab];

    snapshotContent.innerHTML = `
      <small>${data.label}</small>
      <h3>${data.title}</h3>
      <p>${data.text}</p>
      <div class="chips">${data.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    `;
  });
});

// Dev DNA code tabs
const snippets = {
  profile: `name = "Humaira Afsheen"
focus = ["Programming", "AI / ML"]
toolkit = ["Python", "C", "HTML", "CSS", "JavaScript"]
status = "Learning. Building. Improving."

print("The journey has just begun.")`,

  python: `def keep_growing():
    learn = True
    build = True

    if learn and build:
        return "Progress, one step at a time."

print(keep_growing())`,

  javascript: `const myJourney = {
  mindset: "Learn. Build. Improve.",
  interests: ["AI", "Machine Learning", "Web"],
  currentlyBuilding: "Expense Tracker"
};

console.log("One idea at a time!");`,

  c: `#include <stdio.h>

int main(void) {
    printf("Keep learning!\\n");
    printf("Keep building!\\n");
    return 0;
}`
};

const codeDisplay = $("#codeDisplay");
const lineNumbers = $("#lineNumbers");
const codeTabs = $$(".code-tab");
let activeCode = "profile";

function showCode(language) {
  activeCode = language;
  const snippet = snippets[language];

  codeDisplay.textContent = snippet;
  lineNumbers.innerHTML = snippet
    .split("\n")
    .map((_, index) => String(index + 1).padStart(2, "0"))
    .join("<br>");

  codeTabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.code === language);
  });
}

codeTabs.forEach(tab => {
  tab.addEventListener("click", () => showCode(tab.dataset.code));
});

showCode(activeCode);

// Copy current code snippet
$("#copyCode").addEventListener("click", async event => {
  const button = event.currentTarget;

  try {
    await navigator.clipboard.writeText(snippets[activeCode]);
    button.textContent = "Copied ✓";
  } catch {
    button.textContent = "Copy unavailable";
  }

  setTimeout(() => {
    button.textContent = "Copy snippet ↗";
  }, 1600);
});

// Footer year
$("#year").textContent = new Date().getFullYear();
