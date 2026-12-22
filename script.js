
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

/* =================================
   THE GROWTH SIGNAL - GITHUB DATA
================================= */

async function initGrowthSignal() {

    const graph = document.getElementById("growth-graph");
    const line = document.getElementById("growth-line");
    const glowLine = document.getElementById("growth-glow-line");
    const marker = document.getElementById("growth-marker");
    const totalElement = document.getElementById("growth-total");
    const tooltip = document.getElementById("growth-tooltip");
    const dateElement = document.getElementById("growth-date");
    const countElement = document.getElementById("growth-count");
    const message = document.getElementById("growth-message");

    if (!graph || !line) return;

    try {

        const response = await fetch(
            "https://github-contributions-api.jogruber.de/v4/humairaafsheen?y=last"
        );

        if (!response.ok) {
            throw new Error("GitHub activity unavailable");
        }

        const data = await response.json();
        const contributions = data.contributions || [];

        if (!contributions.length) {
            throw new Error("No contribution data found");
        }

        const activity = contributions.slice(-365);

        const total = activity.reduce(
            (sum, day) => sum + day.count,
            0
        );

        totalElement.textContent = total.toLocaleString();

        message.textContent =
            "Every contribution is another step in the journey.";

        const width = 900;
        const height = 180;
        const padding = 12;

        const maxValue = Math.max(
            1,
            ...activity.map(day => day.count)
        );

        const points = activity.map((day, index) => {

            const x = (index / Math.max(1, activity.length - 1)) * width;

            const y = height - padding -
                (day.count / maxValue) * (height - padding * 2);

            return {
                x,
                y,
                date: day.date,
                count: day.count
            };
        });

        const path = points.map((point, index) => {

            return `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`;

        }).join(" ");

        line.setAttribute("d", path);
        glowLine.setAttribute("d", path);

        // Animate the line drawing

        const length = line.getTotalLength();

        line.style.strokeDasharray = length;
        line.style.strokeDashoffset = length;

        requestAnimationFrame(() => {
            line.style.transition = "stroke-dashoffset 2.5s ease";
            line.style.strokeDashoffset = "0";

            glowLine.style.strokeDasharray = length;
            glowLine.style.strokeDashoffset = length;
            glowLine.style.transition = "stroke-dashoffset 2.5s ease";

            requestAnimationFrame(() => {
                glowLine.style.strokeDashoffset = "0";
            });
        });

        // Interactive graph exploration

        function exploreGraph(event) {

            const rect = graph.getBoundingClientRect();

            const pointerX =
                ((event.clientX - rect.left) / rect.width) * width;

            let closest = points[0];

            for (const point of points) {
                if (
                    Math.abs(point.x - pointerX) <
                    Math.abs(closest.x - pointerX)
                ) {
                    closest = point;
                }
            }

            marker.setAttribute("cx", closest.x);
            marker.setAttribute("cy", closest.y);
            marker.setAttribute("opacity", "1");

            dateElement.textContent =
                new Date(closest.date + "T00:00:00")
                    .toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    });

            countElement.textContent =
                `${closest.count} contribution${closest.count === 1 ? "" : "s"}`;

            const tooltipX =
                (closest.x / width) * rect.width;

            const tooltipY =
                (closest.y / height) * rect.height;

            tooltip.style.display = "block";
            tooltip.style.left = `${tooltipX}px`;
            tooltip.style.top = `${tooltipY}px`;
        }

        graph.addEventListener("pointermove", exploreGraph);

        graph.addEventListener("pointerleave", () => {
            tooltip.style.display = "none";
            marker.setAttribute("opacity", "0");
        });

        // Keyboard accessibility

        graph.setAttribute("tabindex", "0");
        graph.setAttribute("role", "slider");
        graph.setAttribute("aria-valuemin", "0");
        graph.setAttribute("aria-valuemax", String(points.length - 1));
        graph.setAttribute("aria-valuenow", "0");

        graph.addEventListener("keydown", event => {

            if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
            ) {
                event.preventDefault();

                const current = Number(
                    graph.getAttribute("aria-valuenow")
                );

                const next = Math.max(
                    0,
                    Math.min(
                        points.length - 1,
                        current + (event.key === "ArrowRight" ? 1 : -1)
                    )
                );

                graph.setAttribute("aria-valuenow", String(next));

                const point = points[next];

                marker.setAttribute("cx", point.x);
                marker.setAttribute("cy", point.y);
                marker.setAttribute("opacity", "1");

                dateElement.textContent = point.date;
                countElement.textContent =
                    `${point.count} contributions`;

                tooltip.style.display = "block";
                tooltip.style.left =
                    `${(point.x / width) * graph.clientWidth}px`;
                tooltip.style.top =
                    `${(point.y / height) * graph.clientHeight}px`;
            }
        });

    } catch (error) {

        console.error("Growth Signal:", error);

        totalElement.textContent = "--";

        message.textContent =
            "Contribution data is temporarily unavailable. Please explore again later.";
    }
}

initGrowthSignal();
