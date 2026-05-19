# Todo App with LocalStorage

A professional Todo application built with React and Vite. The app supports full CRUD operations, filtering, localStorage persistence, keyboard accessibility, and responsive design.

## Live Demo
https://todo-app-amber-nu-77.vercel.app/

## GitHub Repository
https://github.com/AMRIsoja/todo-app

## Features

- Add new todos
- Edit existing todos
- Delete todos
- Mark todos as completed
- Filter by All, Active, and Completed
- Persist data using localStorage
- Context-aware empty state messages
- Statistics dashboard
- Keyboard accessibility (Enter, Escape, Tab)
- Responsive design
- Smooth animations and transitions

## Technologies Used

- React
- Vite
- JavaScript (ES6+)
- CSS3
- localStorage API

## Project Structure

src/
├── components/
│   ├── TodoForm.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   └── EmptyState.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css

## Getting Started

```bash
git clone https://github.com/AMRIsoja/todo-app.git
cd todo-app
npm install
npm run dev