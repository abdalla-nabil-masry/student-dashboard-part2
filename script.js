const THEME_KEY = "student-dashboard:theme";
const NAME_KEY = "student-dashboard:name";
const TASKS_KEY = "student-dashboard:tasks";
const FILTERS = ["all", "pending", "done"];

const themeToggle = document.getElementById("theme-toggle");
const greetingEl = document.getElementById("greeting");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const forgetNameBtn = document.getElementById("forget-name");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const filterButtons = document.querySelectorAll(".filter-btn");
const clockEl = document.getElementById("clock");
const offlineBanner = document.getElementById("offline-banner");

function applyTheme(nextTheme) {
  const validTheme = nextTheme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", validTheme);
  themeToggle.textContent =
    validTheme === "dark" ? "Switch to light" : "Switch to dark";
}

function saveTheme(nextTheme) {
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch (error) {
    console.warn("Could not save", THEME_KEY, error);
  }
}

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
  } catch {
    // Fall back to device preference if storage cannot be read.
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

let theme = getInitialTheme();
applyTheme(theme);

themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  saveTheme(theme);
});