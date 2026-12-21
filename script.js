
document.getElementById("year").textContent = new Date().getFullYear();

// MOBILE NAVIGATION
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.textContent = open ? "✕" : "☰";
  navToggle.setAttribute("aria-expanded", String(open));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.textContent = "☰";
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// SCROLL PROGRESS
const meter = document.getElementById("scrollMeter");

function updateScrollMeter() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  meter.style.width = `${maxScroll > 0 ? scrollY / maxScroll * 100 : 0}%`;
}

addEventListener("scroll", updateScrollMeter, { passive: true });
updateScrollMeter();

// REVEAL SECTIONS AS THEY ENTER VIEW
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// SOFT MOUSE LIGHT
const halo = document.getElementById("cursorHalo");

if (matchMedia("(pointer:fine)").matches) {
  addEventListener("pointermove", event => {
    halo.style.left = event.clientX + "px";
    halo.style.top = event.clientY + "px";
    halo.style.opacity = ".85";
  }, { passive: true });

  addEventListener("pointerleave", () => {
    halo.style.opacity = "0";
  });
}

// INTERACTIVE MINDSET CODE PANEL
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
    document.querySelectorAll(".code-tab").forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");
    codeContent.textContent = codeSamples[tab.dataset.file];
  });
});

// GITHUB CONTRIBUTION HEATMAP
async function loadContributions() {
  const grid = document.getElementById("heatmap");
  const status = document.getElementById("activityStatus");
  const totalElement = document.getElementById("contributionTotal");
  const activeElement = document.getElementById("activeDays");
  const tooltip = document.getElementById("heatmapTooltip");

  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/humairaafsheen?y=last"
    );

    if (!response.ok) {
      throw new Error("Contribution service unavailable");
    }

    const data = await response.json();
    const days = (data.contributions || []).slice(-364);

    if (!days.length) {
      throw new Error("No activity data returned");
    }

    const total = days.reduce(
      (sum, day) => sum + Number(day.count || 0), 0
    );

    const active = days.filter(
      day => Number(day.count) > 0
    ).length;

    totalElement.textContent = total.toLocaleString();
    activeElement.textContent = active;
    status.textContent = "Public GitHub activity · last 12 months";

    // Align the first day to the correct weekday.
    const firstDate = new Date(days[0].date + "T00:00:00");
    const offset = firstDate.getDay();

    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("span");
      blank.className = "heat-cell";
      blank.style.visibility = "hidden";
      grid.appendChild(blank);
    }

    const maxCount = Math.max(
      1, ...days.map(day => Number(day.count || 0))
    );

    const months = new Map();

    days.forEach((day, index) => {
      const date = new Date(day.date + "T00:00:00");

      if (date.getDate() === 1 || index === 0) {
        const week = Math.floor((index + offset) / 7);
        const key = `${date.getMonth()}-${date.getFullYear()}`;

        if (!months.has(key)) {
          months.set(key, {
            week,
            name: date.toLocaleString("en", { month: "short" })
          });
        }
      }

      const count = Number(day.count || 0);
      const ratio = count / maxCount;

      let level = 0;
      if (count > 0) level = 1;
      if (ratio >= 0.25) level = 2;
      if (ratio >= 0.50) level = 3;
      if (ratio >= 0.75) level = 4;

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = `heat-cell level-${level}`;
      cell.setAttribute(
        "aria-label",
        `${count} contributions on ${day.date}`
      );

      cell.dataset.date = day.date;
      cell.dataset.count = count;

      cell.addEventListener("pointerenter", () => showTooltip(cell));
      cell.addEventListener("focus", () => showTooltip(cell));
      cell.addEventListener("pointerleave", hideTooltip);
      cell.addEventListener("blur", hideTooltip);

      grid.appendChild(cell);
    });

    // Month labels
    const monthLabels = document.getElementById("monthLabels");

    months.forEach(month => {
      const label = document.createElement("span");
      label.textContent = month.name;
      label.style.left = `${month.week * 16}px`;
      monthLabels.appendChild(label);
    });

  } catch (error) {
    status.textContent =
      "GitHub activity is temporarily unavailable. Please refresh later.";
    totalElement.textContent = "—";
    activeElement.textContent = "—";
  }

  function showTooltip(cell) {
    const date = new Date(
      cell.dataset.date + "T00:00:00"
    ).toLocaleDateString("en", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    tooltip.textContent =
      `${cell.dataset.count} contributions · ${date}`;

    const cellRect = cell.getBoundingClientRect();
    const parentRect = grid.parentElement.getBoundingClientRect();

    tooltip.style.display = "block";
    tooltip.style.left =
      `${Math.max(4, Math.min(
        cellRect.left - parentRect.left,
        parentRect.width - 190
      ))}px`;

    tooltip.style.top =
      `${Math.max(0, cellRect.top - parentRect.top - 34)}px`;
  }

  function hideTooltip() {
    tooltip.style.display = "none";
  }
}

loadContributions();
