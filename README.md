# TaskFlow

TaskFlow is a kanban board for managing tasks, built with React and TypeScript. Users create boards, add tasks with a deadline and priority, and move them between columns by drag and drop. Data comes from a REST API (json-server) and is loaded with TanStack Query.

## Features

- **Boards:** create several boards, each with its own tasks; duplicate board names are not allowed.
- **Kanban columns:** To do, In progress, Review and Done; move tasks by drag and drop or with buttons.
- **Task form with validation:** React Hook Form + Zod; title up to 50 characters, description up to 200, a deadline that is not in the past, priority Low / Medium / High.
- **Search, filter and sort:** search by title with debounce, filter by priority, sort by deadline or priority.
- **Task details:** a nested route `/boards/:boardId/tasks/:taskId`; Esc closes it.
- **Bulk actions:** mark all tasks as done, move them all back to To do, clear completed tasks.
- **Progress counter:** "Done X of Y" for the current board.
- **Delete confirmation:** a modal window before deleting a task.
- **Dark theme:** stored with Zustand and saved between visits.
- **Animations:** cards and columns are animated with Motion.
- **Responsive layout:** works on phones, tablets and desktop.

## Tech stack

React 19 · TypeScript · React Router · TanStack Query · Zustand · React Hook Form · Zod · dnd-kit · Motion · Vite · json-server

## In progress

- Finishing the move of tasks from localStorage to the API.
- Validating server responses with Zod.
- Optimistic updates for drag and drop.
- Deploy.

## Getting started

Copy `db.example.json` to `db.json`, then start the API and the app in two terminals:

```sh
npm install
npm run server
npm run dev
```

The API runs on http://localhost:3000.
