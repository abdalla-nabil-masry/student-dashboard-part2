# Student Dashboard, Part 2

A responsive student dashboard built with plain HTML, CSS, and JavaScript that remembers your theme, display name, tasks, and URL filter.

## Live Site

[Open Student Dashboard, Part 2](https://abdalla-nabil-masry.github.io/student-dashboard-part2/)

## Screenshot

![Student Dashboard, Part 2 screenshot](screenshot.png)

## Features

1. **Theme and name** – Follows your device theme on first visit with `matchMedia`, saves your choice in `localStorage`, trims your name, and asks before forgetting it.
2. **Task list** – Add, toggle done, and delete tasks with safe `loadJSON`/`saveJSON` helpers and immutable array updates (`spread`, `map`, `filter`).
3. **Filter in the URL** – Switch between `All`, `Pending`, and `Done` using `?filter=all|pending|done` with `URLSearchParams` and `history.replaceState`.
4. **Live info** – Displays a real-time clock using a single `setInterval` timer and an offline banner driven by `online`/`offline` events.
5. **Safety** – Uses `textContent` and `replaceChildren()` everywhere so user input and stored data are always rendered as plain text.

## Run Locally

1. Open this folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.
3. Open Chrome DevTools (`F12`) to inspect `Application > Local Storage` and test offline mode.
