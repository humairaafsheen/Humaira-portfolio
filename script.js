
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

// GitHub contribution graph
async function loadGitHubContributions() {
  const grid = document.getElementById("contributionGrid");
  const status = document.getElementById("graphStatus");
  const totalElement = document.getElementById("contributionTotal");
  const activeElement = document.getElementById("activeDays");
  const tooltip = document.getElementById("graphTooltip");
  const monthLabels = document.getElementById("monthLabels");

  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/humairaafsheen?y=last"
    );

    if (!response.ok) throw new Error("GitHub data unavailable");

    const payload = await response.json();
    const days = (payload.contributions || []).slice(-364);

    if (!days.length) throw new Error("No contribution data");

    const total = days.reduce((sum, day) => sum + Number(day.count || 0), 0);
    const active = days.filter(day => Number(day.count || 0) > 0).length;

    totalElement.textContent = total.toLocaleString();
    activeElement.textContent = active.toLocaleString();
    status.textContent = "Public GitHub activity · last 12 months";

    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const weekdayOffset = firstDate.getDay();

    for (let i = 0; i < weekdayOffset; i++) {
      const spacer = document.createElement("span");
      spacer.className = "contribution-cell";
      spacer.style.visibility = "hidden";
      grid.appendChild(spacer);
    }

    const maxCount = Math.max(1, ...days.map(day => Number(day.count || 0)));
    const months = new Map();

    days.forEach((day, index) => {
      const date = new Date(`${day.date}T00:00:00`);
      const weekIndex = Math.floor((index + weekdayOffset) / 7);
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

      if ((date.getDate() <= 7 || index === 0) && !months.has(monthKey)) {
        months.set(monthKey, {
          week: weekIndex,
          name: date.toLocaleString("en", { month: "short" })
        });
      }

      const count = Number(day.count || 0);
      const ratio = count / maxCount;
      let level = 0;

      if (count > 0) level = 1;
      if (ratio >= .25) level = 2;
      if (ratio >= .5) level = 3;
      if (ratio >= .75) level = 4;

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = `contribution-cell level-${level}`;
      cell.dataset.date = day.date;
      cell.dataset.count = count;
      cell.setAttribute("aria-label", `${count} contributions on ${day.date}`);

      cell.addEventListener("pointerenter", () => showTooltip(cell));
      cell.addEventListener("focus", () => showTooltip(cell));
      cell.addEventListener("pointerleave", hideTooltip);
      cell.addEventListener("blur", hideTooltip);

      grid.appendChild(cell);
    });

    months.forEach(month => {
      const label = document.createElement("span");
      label.textContent = month.name;
      label.style.left = `${month.week * 16}px`;
      monthLabels.appendChild(label);
    });

  } catch (error) {
    status.textContent = "GitHub activity is temporarily unavailable. Refresh later.";
    totalElement.textContent = "—";
    activeElement.textContent = "—";
  }

  function showTooltip(cell) {
    const date = new Date(`${cell.dataset.date}T00:00:00`)
      .toLocaleDateString("en", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });

    tooltip.textContent = `${cell.dataset.count} contributions · ${date}`;

    const cellRect = cell.getBoundingClientRect();
    const parentRect = grid.parentElement.getBoundingClientRect();

    tooltip.style.display = "block";
    tooltip.style.left = `${Math.max(4, Math.min(
      cellRect.left - parentRect.left,
      parentRect.width - 205
    ))}px`;
    tooltip.style.top = `${Math.max(
      0,
      cellRect.top - parentRect.top - 36
    )}px`;
  }

  function hideTooltip() {
    tooltip.style.display = "none";
  }
}

loadGitHubContributions();
