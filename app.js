import GREETINGS from "./greetings.js";

const DEFAULT_TEAM = [
  "Team Member 1",
  "Team Member 2",
  "Team Member 3",
  "Team Member 4",
  "Team Member 5",
  "Team Member 6",
];

const CARD_COLORS = [
  { bg: "bg-blue-50", border: "border-blue-400", accent: "text-blue-700" },
  { bg: "bg-amber-50", border: "border-amber-400", accent: "text-amber-700" },
  { bg: "bg-green-50", border: "border-green-400", accent: "text-green-700" },
  { bg: "bg-purple-50", border: "border-purple-400", accent: "text-purple-700" },
  { bg: "bg-rose-50", border: "border-rose-400", accent: "text-rose-700" },
  { bg: "bg-teal-50", border: "border-teal-400", accent: "text-teal-700" },
];

/** Deterministic greeting index based on day-of-year + member offset */
function getGreetingIndex(memberIndex) {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86_400_000);
  // Each member gets a different greeting by using offset
  const seed = (dayOfYear * 7 + memberIndex * 31) % GREETINGS.length;
  return seed;
}

function loadTeam() {
  const saved = localStorage.getItem("daily-greetings-team");
  return saved ? JSON.parse(saved) : [...DEFAULT_TEAM];
}

function saveTeam(team) {
  localStorage.setItem("daily-greetings-team", JSON.stringify(team));
}

function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0]?.toUpperCase() || "")
    .join("")
    .slice(0, 2);
}

function getTodayLabel() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderCards(team) {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  team.forEach((name, i) => {
    const greeting = GREETINGS[getGreetingIndex(i)];
    const color = CARD_COLORS[i % CARD_COLORS.length];
    const initials = getInitials(name);
    const delay = i * 100;

    const card = document.createElement("div");
    card.className = `group ${color.bg} ${color.border} border-2 rounded-2xl p-6 
      shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1
      opacity-0 animate-fade-in`;
    card.style.animationDelay = `${delay}ms`;
    card.innerHTML = `
      <div class="flex items-center gap-4 mb-4">
        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#0053e2] to-[#ffc220] 
          flex items-center justify-center text-white font-bold text-lg shadow-md
          group-hover:scale-110 transition-transform duration-300">
          ${initials}
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-gray-800 text-lg truncate">${escapeHtml(name)}</h3>
        </div>
        <button onclick="openEditModal(${i})" 
          class="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg
          hover:bg-white/60" aria-label="Edit ${escapeHtml(name)}" title="Edit name">
          ✏️
        </button>
      </div>
      <p class="${color.accent} text-xl font-medium leading-relaxed">${escapeHtml(greeting)}</p>
    `;
    container.appendChild(card);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderApp() {
  const team = loadTeam();
  document.getElementById("date-label").textContent = getTodayLabel();
  renderCards(team);
}

// --- Edit Modal ---
window.openEditModal = function (index) {
  const team = loadTeam();
  const modal = document.getElementById("edit-modal");
  const input = document.getElementById("edit-input");
  const form = document.getElementById("edit-form");

  input.value = team[index];
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  input.focus();
  input.select();

  form.onsubmit = (e) => {
    e.preventDefault();
    const newName = input.value.trim();
    if (newName && newName.length <= 40) {
      team[index] = newName;
      saveTeam(team);
      renderApp();
    }
    closeEditModal();
  };
};

window.closeEditModal = function () {
  const modal = document.getElementById("edit-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

// --- Settings Modal (bulk edit) ---
window.openSettings = function () {
  const team = loadTeam();
  const modal = document.getElementById("settings-modal");
  const container = document.getElementById("settings-inputs");

  container.innerHTML = team
    .map(
      (name, i) => `
    <div class="flex items-center gap-3">
      <span class="w-8 h-8 rounded-full bg-gradient-to-br from-[#0053e2] to-[#ffc220] 
        flex items-center justify-center text-white text-sm font-bold">${i + 1}</span>
      <input type="text" value="${escapeHtml(name)}" maxlength="40"
        class="settings-name-input flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 
        focus:border-[#0053e2] focus:ring-2 focus:ring-blue-200 outline-none transition-all"
        aria-label="Team member ${i + 1} name" />
    </div>
  `
    )
    .join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.closeSettings = function () {
  const modal = document.getElementById("settings-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

window.saveSettings = function () {
  const inputs = document.querySelectorAll(".settings-name-input");
  const team = Array.from(inputs)
    .map((input) => input.value.trim())
    .map((name) => name || "Unnamed");
  saveTeam(team);
  renderApp();
  closeSettings();
};

window.resetTeam = function () {
  if (confirm("Reset all names to defaults?")) {
    localStorage.removeItem("daily-greetings-team");
    renderApp();
    closeSettings();
  }
};

// --- Shuffle (preview a random greeting set — doesn't change the daily one) ---
window.shufflePreview = function () {
  const team = loadTeam();
  const container = document.getElementById("cards-container");
  const cards = container.querySelectorAll("[class*=animate-fade-in]");

  cards.forEach((card, i) => {
    const randomIdx = Math.floor(Math.random() * GREETINGS.length);
    const greeting = GREETINGS[randomIdx];
    const color = CARD_COLORS[i % CARD_COLORS.length];
    const pEl = card.querySelector("p");
    if (pEl) {
      card.classList.add("scale-95", "opacity-50");
      setTimeout(() => {
        pEl.textContent = greeting;
        card.classList.remove("scale-95", "opacity-50");
      }, 200);
    }
  });
};

// --- Init ---
document.addEventListener("DOMContentLoaded", renderApp);

// Close modals on backdrop click
document.addEventListener("click", (e) => {
  if (e.target.id === "edit-modal") closeEditModal();
  if (e.target.id === "settings-modal") closeSettings();
});

// Close modals on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeEditModal();
    closeSettings();
  }
});
