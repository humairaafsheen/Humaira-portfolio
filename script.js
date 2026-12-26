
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
   THE GROWTH SIGNAL — FULL JOURNEY
================================= */

async function initGrowthSignal() {
    const graph = document.getElementById("growth-graph");
    const line = document.getElementById("growth-line");
    const glowLine = document.getElementById("growth-glow-line");
    const marker = document.getElementById("growth-marker");
    const halo = document.getElementById("growth-marker-halo");

    const totalEl = document.getElementById("growth-total");
    const tooltip = document.getElementById("growth-tooltip");
    const dateEl = document.getElementById("growth-date");
    const countEl = document.getElementById("growth-count");
    const rangeEl = document.getElementById("growth-range");
    const monthsEl = document.getElementById("growth-months");
    const message = document.getElementById("growth-message");

    if (!graph || !line || !totalEl) return;

    const dateLabel = date => new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    const monthLabel = date => new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric"
        });

    function hideTooltip() {
        tooltip.style.display = "none";
        marker.setAttribute("opacity", "0");
        halo.setAttribute("opacity", "0");
    }

    try {
        // Fetch the public contribution history for all available years.
        const response = await fetch(
            "https://github-contributions-api.jogruber.de/v4/humairaafsheen?y=all"
        );

        if (!response.ok) {
            throw new Error("Could not load GitHub contribution data.");
        }

        const data = await response.json();

        const returnedDays = data.contributions || [];

        const contributionMap = new Map(
            returnedDays.map(day => [day.date, Number(day.count || 0)])
        );

        // Find the first day with an actual contribution.
        const firstActive = returnedDays
            .filter(day => Number(day.count) > 0)
            .sort((a, b) => a.date.localeCompare(b.date))[0];

        if (!firstActive) {
            throw new Error("No public contribution history found.");
        }

        const now = new Date();

        const today = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");

        // Begin one month before the first contribution.
        const firstDate = new Date(firstActive.date + "T00:00:00");

        const startDate = new Date(
            firstDate.getFullYear(),
            firstDate.getMonth() - 1,
            1
        );

        // Build a complete daily timeline, including zero-contribution days.
        const activity = [];

        for (
            let date = new Date(startDate);
            date <= now;
            date.setDate(date.getDate() + 1)
        ) {
            const iso = [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, "0"),
                String(date.getDate()).padStart(2, "0")
            ].join("-");

            activity.push({
                date: iso,
                count: contributionMap.get(iso) || 0
            });
        }

        const total = activity.reduce(
            (sum, day) => sum + day.count,
            0
        );

        const activeDays = activity.filter(
            day => day.count > 0
        ).length;

        totalEl.textContent = total.toLocaleString("en-IN");

        rangeEl.textContent =
            monthLabel(activity[0].date) + " — " + monthLabel(today);

        message.textContent =
            activeDays.toLocaleString("en-IN") +
            " active days in your public GitHub journey. Explore the line to see each day's contributions.";

        // Graph dimensions.
        const width = 900;
        const height = 190;
        const top = 18;
        const bottom = 164;

        const maxCount = Math.max(
            1,
            ...activity.map(day => day.count)
        );

        const firstTime = new Date(
            activity[0].date + "T00:00:00"
        ).getTime();

        const lastTime = new Date(
            activity[activity.length - 1].date + "T00:00:00"
        ).getTime();

        const timeSpan = Math.max(1, lastTime - firstTime);

        const points = activity.map(day => {
            const time = new Date(
                day.date + "T00:00:00"
            ).getTime();

            return {
                x: ((time - firstTime) / timeSpan) * width,
                y: bottom - (day.count / maxCount) * (bottom - top),
                date: day.date,
                count: day.count
            };
        });

        // Create a smooth curve from the real daily contribution values.
        let path = `M ${points[0].x} ${points[0].y}`;

        for (let i = 1; i < points.length - 1; i++) {
            const middleX = (points[i].x + points[i + 1].x) / 2;
            const middleY = (points[i].y + points[i + 1].y) / 2;

            path += ` Q ${points[i].x} ${points[i].y} ${middleX} ${middleY}`;
        }

        const lastPoint = points[points.length - 1];

        path += ` T ${lastPoint.x} ${lastPoint.y}`;

        line.setAttribute("d", path);
        glowLine.setAttribute("d", path);

        // Add month labels from the starting month to the current month.
        monthsEl.replaceChildren();

        const monthCount =
            (now.getFullYear() - startDate.getFullYear()) * 12 +
            now.getMonth() - startDate.getMonth() + 1;

        for (let i = 0; i < monthCount; i++) {
            const month = new Date(
                startDate.getFullYear(),
                startDate.getMonth() + i,
                1
            );

            const label = document.createElement("span");

            label.textContent = month.toLocaleDateString("en-IN", {
                month: "short",
                year: "2-digit"
            });

            const position = Math.max(
                0,
                Math.min(100, ((month.getTime() - firstTime) / timeSpan) * 100)
            );

            label.style.left = position + "%";
            monthsEl.appendChild(label);
        }

        // Draw the line automatically when the page loads.
        const length = line.getTotalLength();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        [line, glowLine].forEach(pathElement => {
            pathElement.style.strokeDasharray = length;
            pathElement.style.strokeDashoffset =
                reducedMotion ? "0" : length;
        });

        if (!reducedMotion) {
            requestAnimationFrame(() => {
                [line, glowLine].forEach(pathElement => {
                    pathElement.style.transition =
                        "stroke-dashoffset 2.4s cubic-bezier(.22,.7,.2,1)";

                    pathElement.style.strokeDashoffset = "0";
                });
            });
        }

        // Display the selected day's contribution details.
        function showPoint(point, index) {
            marker.setAttribute("cx", point.x);
            marker.setAttribute("cy", point.y);

            halo.setAttribute("cx", point.x);
            halo.setAttribute("cy", point.y);

            marker.setAttribute("opacity", "1");
            halo.setAttribute("opacity", "1");

            dateEl.textContent = dateLabel(point.date);

            countEl.textContent =
                point.count + " contribution" +
                (point.count === 1 ? "" : "s");

            const rect = graph.getBoundingClientRect();

            const tooltipX = Math.max(
                70,
                Math.min(
                    rect.width - 70,
                    (point.x / width) * rect.width
                )
            );

            const tooltipY = Math.max(
                8,
                (point.y / height) * rect.height
            );

            tooltip.style.left = tooltipX + "px";
            tooltip.style.top = tooltipY + "px";
            tooltip.style.display = "block";

            graph.setAttribute("aria-valuenow", String(index));
            graph.setAttribute(
                "aria-valuetext",
                dateLabel(point.date) + ": " + point.count + " contributions"
            );
        }

        // Find the nearest day as visitors explore the graph.
        function exploreGraph(event) {
            const rect = graph.getBoundingClientRect();

            const pointerX = Math.max(
                0,
                Math.min(
                    width,
                    ((event.clientX - rect.left) / rect.width) * width
                )
            );

            let low = 0;
            let high = points.length - 1;

            while (low < high) {
                const middle = Math.floor((low + high) / 2);

                if (points[middle].x < pointerX) {
                    low = middle + 1;
                } else {
                    high = middle;
                }
            }

            const index =
                low > 0 &&
                Math.abs(points[low - 1].x - pointerX) <
                Math.abs(points[low].x - pointerX)
                    ? low - 1
                    : low;

            showPoint(points[index], index);
        }

        graph.setAttribute("tabindex", "0");
        graph.setAttribute("role", "slider");
        graph.setAttribute(
            "aria-label",
            "Explore daily GitHub contributions using the arrow keys."
        );
        graph.setAttribute("aria-valuemin", "0");
        graph.setAttribute("aria-valuemax", String(points.length - 1));
        graph.setAttribute("aria-valuenow", "0");

        graph.addEventListener("pointermove", exploreGraph);
        graph.addEventListener("pointerdown", exploreGraph);
        graph.addEventListener("pointerleave", hideTooltip);

        // Keyboard exploration.
        graph.addEventListener("keydown", event => {
            if (
                event.key !== "ArrowLeft" &&
                event.key !== "ArrowRight"
            ) return;

            event.preventDefault();

            const current = Number(
                graph.getAttribute("aria-valuenow") || 0
            );

            const next = Math.max(
                0,
                Math.min(
                    points.length - 1,
                    current + (event.key === "ArrowRight" ? 1 : -1)
                )
            );

            showPoint(points[next], next);
        });

    } catch (error) {
        console.error("Growth Signal:", error);

        totalEl.textContent = "--";
        rangeEl.textContent = "ACTIVITY TEMPORARILY UNAVAILABLE";

        message.textContent =
            "Your GitHub contribution history could not be loaded right now. Please try again later.";
    }
}

initGrowthSignal();
