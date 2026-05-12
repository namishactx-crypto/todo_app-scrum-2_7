# Todo App

A lightweight, browser-based todo list that lets users quickly capture and remove tasks. It requires no installation, no server, and no account — just open the HTML file and start adding tasks. It is aimed at anyone who needs a fast, distraction-free way to track a short list of things to do.

## Features

- Add a task by typing in the input field and clicking **Add** or pressing **Enter**
- Delete any task instantly with its **Delete** button
- Validation prevents empty tasks from being added, with an inline error message
- Task list updates immediately without any page refresh
- Empty-state message is shown when there are no tasks
- Clean, responsive interface that works in any modern browser

## Usage

1. Open `index.html` directly in any modern web browser (no build step required).
2. Type a task into the input field.
3. Click **Add** or press **Enter** to add it to the list.
4. Click **Delete** next to any task to remove it.

To run the unit tests:

```bash
npm install
npm test
```

## Tech Stack

- **HTML5** — semantic markup and structure
- **CSS3** — custom properties, flexbox, keyframe animations
- **Vanilla JavaScript (ES5/ES6)** — DOM manipulation, in-memory state, pure functions
- **Jest 26** — unit testing of pure business-logic functions
