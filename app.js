// The Board: renders each widget into a card. To add a widget, write its
// logic in widgets.js (with a test), then add an entry to WIDGETS below.
import {
  countdownParts,
  formatCountdown,
  formatTime,
  isNewYearsDay,
  nextNewYear,
  formatDate,
  nextCount,
  quoteOfTheDay,
  resolveTheme,
  rollDie,
  toggleTheme,
} from "./widgets.js";

const THEME_KEY = "the-board-theme";

// Each widget: an id, a title, and a mount(body) function that fills the card.
// mount may return a cleanup function; it is not used yet, but keeps the door open.
const WIDGETS = [
  {
    id: "clock",
    title: "Clock",
    mount(body) {
      const time = document.createElement("p");
      time.className = "clock-time";
      const day = document.createElement("p");
      day.className = "muted";
      body.append(time, day);
      const tick = () => {
        const now = new Date();
        time.textContent = formatTime(now);
        day.textContent = formatDate(now);
      };
      tick();
      const timer = setInterval(tick, 1000);
      return () => clearInterval(timer);
    },
  },
  {
    id: "counter",
    title: "Counter",
    mount(body) {
      let count = 0;
      const value = document.createElement("p");
      value.className = "counter-value";
      value.setAttribute("aria-live", "polite");
      const row = document.createElement("div");
      row.className = "button-row";
      const render = () => {
        value.textContent = String(count);
      };
      for (const [action, label, text] of [
        ["decrement", "Decrease count", "-"],
        ["reset", "Reset count", "Reset"],
        ["increment", "Increase count", "+"],
      ]) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.setAttribute("aria-label", label);
        button.addEventListener("click", () => {
          count = nextCount(count, action);
          render();
        });
        row.append(button);
      }
      render();
      body.append(value, row);
    },
  },
  {
    id: "quote",
    title: "Quote of the day",
    mount(body) {
      const quote = quoteOfTheDay(new Date());
      const figure = document.createElement("figure");
      const text = document.createElement("blockquote");
      text.textContent = quote.text;
      const cite = document.createElement("figcaption");
      cite.className = "muted";
      cite.textContent = quote.author;
      figure.append(text, cite);
      body.append(figure);
    },
  },
  {
    id: "dice",
    title: "Dice roller",
    mount(body) {
      const result = document.createElement("p");
      result.className = "dice-value";
      result.setAttribute("aria-live", "polite");
      result.textContent = "–";
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Roll a six-sided die";
      button.addEventListener("click", () => {
        result.textContent = `You rolled ${rollDie(6)}`;
      });
      body.append(result, button);
    },
  },
  {
    id: "new-year",
    title: "New Year countdown",
    mount(body) {
      // No aria-live: this text changes every second.
      const value = document.createElement("p");
      value.className = "countdown-value";
      const label = document.createElement("p");
      label.className = "muted";
      body.append(value, label);
      const tick = () => {
        const now = new Date();
        if (isNewYearsDay(now)) {
          value.textContent = "Happy New Year!";
          label.textContent = `Welcome to ${now.getFullYear()}.`;
        } else {
          const target = nextNewYear(now);
          value.textContent = formatCountdown(countdownParts(now, target));
          label.textContent = `until 1 January ${target.getFullYear()}`;
        }
      };
      tick();
      const timer = setInterval(tick, 1000);
      return () => clearInterval(timer);
    },
  },
];

function renderBoard(container) {
  for (const widget of WIDGETS) {
    const card = document.createElement("section");
    card.className = "card";
    card.id = `widget-${widget.id}`;
    card.setAttribute("aria-labelledby", `${card.id}-title`);
    const heading = document.createElement("h2");
    heading.id = `${card.id}-title`;
    heading.textContent = widget.title;
    const body = document.createElement("div");
    body.className = "card-body";
    card.append(heading, body);
    container.append(card);
    widget.mount(body);
  }
}

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked (private windows); the toggle still works for this visit.
  }
}

function setupTheme(button) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = resolveTheme(readSavedTheme(), systemDark);
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.textContent = theme === "dark" ? "Light theme" : "Dark theme";
  };
  button.addEventListener("click", () => {
    theme = toggleTheme(theme);
    saveTheme(theme);
    apply();
  });
  apply();
}

setupTheme(document.getElementById("theme-toggle"));
renderBoard(document.getElementById("board"));
