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

function getSavedName() {
  try {
    const raw = localStorage.getItem(NAME_KEY);
    return raw ? raw.trim() : "";
  } catch {
    return "";
  }
}

function renderGreeting() {
  const savedName = getSavedName();
  greetingEl.textContent = savedName
    ? `Welcome back, ${savedName}!`
    : "Welcome, student!";
}

renderGreeting();

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const trimmedName = nameInput.value.trim();
  if (!trimmedName) return;

  try {
    localStorage.setItem(NAME_KEY, trimmedName);
  } catch (error) {
    console.warn("Could not save", NAME_KEY, error);
  }

  nameInput.value = "";
  renderGreeting();
});

forgetNameBtn.addEventListener("click", () => {
  if (!getSavedName()) return;
  const confirmed = confirm("Forget your saved name?");
  if (!confirmed) return;

  try {
    localStorage.removeItem(NAME_KEY);
  } catch (error) {
    console.warn("Could not remove", NAME_KEY, error);
  }

  renderGreeting();
});

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null ? fallback : parsed;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save", key, error);
  }
}

const loadedTasks = loadJSON(TASKS_KEY, []);
let tasks = Array.isArray(loadedTasks) ? loadedTasks : [];

function renderTasks() {
  const items = tasks.map((task) => {
    const li = document.createElement("li");
    li.className = task.done ? "task-item done" : "task-item";

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.done);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = String(task.text);

    label.append(checkbox, span);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger task-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(label, deleteBtn);
    return li;
  });

  taskList.replaceChildren(...items);

  if (tasks.length === 0) {
    emptyMessage.textContent = "No tasks yet.";
    emptyMessage.hidden = false;
  } else {
    emptyMessage.textContent = "";
    emptyMessage.hidden = true;
  }
}

function addTask(rawText) {
  const text = rawText.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    done: false,
  };

  tasks = [...tasks, newTask];
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
});

renderTasks();