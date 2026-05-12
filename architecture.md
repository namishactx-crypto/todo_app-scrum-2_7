# Architecture

## Overview

The Todo App is a purely client-side, single-page application with no backend or persistent storage. All state lives in a JavaScript array in memory and is discarded on page reload.

## Component Breakdown

| Layer | File | Responsibility |
|---|---|---|
| Markup | `index.html` | Static DOM skeleton — input, button, task list, error placeholder |
| Styles | `style.css` | Visual layout, animations, responsive sizing |
| Logic | `app.js` | State management, pure business-logic functions, DOM rendering |

## Data Flow

```mermaid
flowchart TD
    A([User types task text]) --> B[handleAdd]
    B --> C{validateTask}
    C -- invalid --> D[Show error message]
    C -- valid --> E[addTask\npure function]
    E --> F[(tasks array\nin-memory state)]
    F --> G[render]
    G --> H[DOM update\ntask-list ul]
    H --> I([User sees task])
    I --> J([User clicks Delete])
    J --> K[deleteTask\npure function]
    K --> F
```

## State Management

State is a plain JavaScript array (`tasks`) of objects with shape `{ id: number, text: string }`. All mutations go through pure functions (`addTask`, `deleteTask`) that return new arrays without modifying the original, making the logic easily testable.

## Rendering Strategy

A single `render()` function reconstructs the entire task list from the current state array on every change. Given the scale of the application (in-browser todo list), full re-render is simpler and sufficient — no virtual DOM or diffing is needed.
