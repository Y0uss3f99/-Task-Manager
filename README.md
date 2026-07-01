# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
Task Manager App

A simple Task Manager (Todo) application built with React, Redux Toolkit, and Tailwind CSS.

Features


Add a new task with a priority level (High / Medium / Low)
View the task list with a color-coded priority indicator
Edit a task's name and priority
Delete a task
Centralized state management via Redux


Tech Stack


React 18+
Redux Toolkit
React Redux
Tailwind CSS
Vite


Project Structure

src/
├── main.jsx                 # App entry point
├── App.jsx                  # Root component
├── features/
│   └── taskSlice.js         # Redux slice for task management (add / delete / update)
├── components/
│   ├── card/
│   │   └── Card.jsx         # Form for adding a new task
│   └── detailsData/
│       └── DetailsData.jsx  # List/edit/delete tasks
└── pages/
    └── Home.jsx              # Main page that combines the components

Getting Started


Install dependencies:


bash   npm install


Run the local dev server:


bash   npm run dev


Open your browser at the URL shown in the terminal (usually http://localhost:5173)


Additional Dependencies

Make sure the following packages are installed in package.json:

bashnpm install @reduxjs/toolkit react-redux
npm install -D tailwindcss postcss autoprefixer

Important Notes (Redux Setup)


You need a store.js file that combines all reducers:


js  import { configureStore } from "@reduxjs/toolkit";
  import taskReducer from "./features/taskSlice";

  export const store = configureStore({
    reducer: { task: taskReducer },
  });


The App component must be wrapped with <Provider store={store}> in main.jsx so all components can access the Redux state.


Common Bugs Fixed


Naming a local state and an imported action the same (addTask as both state and action) causes name shadowing.
React Hooks (useState, useDispatch, useSelector) must be called at the top level of the component — not inside other functions or after a conditional return.
Make sure createSlice properties are used correctly: actions (plural) and reducer (singular) when exporting.


Author

This is a personal/educational project for practicing React and Redux Toolkit.
