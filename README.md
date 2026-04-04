# 📋 Kanban Task Board

A beautiful, modern Trello-like task management board built with **React + Vite** and **@dnd-kit** for smooth drag-and-drop.

## ✨ Features

- 🗂️ **3 Columns** — To Do, In Progress, Done
- ➕ **Add Tasks** — with title + priority (High / Medium / Low)
- ✏️ **Inline Edit** — click any task title to edit, press `Enter` or click away to save
- 🗑️ **Delete Tasks** — hover a card and click the ✕ button
- 🖱️ **Drag & Drop** — powered by `@dnd-kit/core`, drag cards between columns
- 🎨 **Priority Colors** — Red border (High), Yellow (Medium), Green (Low)
- 💾 **Persistent Storage** — tasks saved to `localStorage` across page reloads
- 🔍 **Search/Filter** — real-time case-insensitive search bar

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── App.jsx              # Main app: state, DnD context, CRUD handlers
├── main.jsx             # React entry point
├── index.css            # Global dark theme + design tokens
└── components/
    ├── TaskBoard.jsx    # Layout wrapper (3 columns)
    ├── Column.jsx       # Droppable column (useDroppable)
    ├── TaskCard.jsx     # Draggable card (useDraggable) + inline edit
    ├── AddTask.jsx      # Input + priority dropdown + submit
    └── SearchBar.jsx    # Real-time search filter
```

## 🧠 State Management

All task state lives in `App.jsx` as a single array.  
Passed down via **props**, updated via **callback functions**.

| Field    | Type                              |
|----------|-----------------------------------|
| id       | string (unique timestamp-based)   |
| title    | string                            |
| status   | `"todo"` \| `"inprogress"` \| `"done"` |
| priority | `"high"` \| `"medium"` \| `"low"` |

## 🎯 Tech Stack

| Tool         | Purpose                  |
|--------------|--------------------------|
| React 18     | UI framework             |
| Vite 5       | Build tool / dev server  |
| @dnd-kit     | Drag-and-drop            |
| localStorage | State persistence        |
| Vanilla CSS  | Styling (dark theme)     |
| Google Fonts | Typography (Inter)       |
