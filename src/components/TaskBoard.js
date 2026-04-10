"use client";

import { useEffect, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";

/*
COMPONENT: TaskBoard
PURPOSE: Main client component that owns the task manager state and business logic.
TYPE: Client Component because it uses useState and useEffect.
PROPS: None.

WHY THIS COMPONENT EXISTS:
This component acts as the control center of the app. It stores the task data,
tracks the active filter, and sends both data and callback functions to child components.
This keeps state in one place, which makes the app easier to reason about.
*/

export default function TaskBoard() {
  /*
  WHY tasks is state:
  Tasks must change when the user adds, toggles, deletes, or clears completed items.
  Since the interface depends on those changes, this belongs in React state.
  */
  const [tasks, setTasks] = useState(() => {
    /*
    WHY this lazy initializer is used:
    localStorage should only be read once when the component first loads in the browser.

    WHY typeof window is checked:
    In Next.js, components may render on the server first.
    localStorage only exists in the browser, so this guard prevents runtime errors.
    */
    if (typeof window === "undefined") return [];

    const savedTasks = localStorage.getItem("task-manager-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  /*
  WHY filter is separate state:
  The current filter changes independently from the actual task list,
  so it should be tracked separately.
  */
  const [filter, setFilter] = useState("all");

  /*
  WHY this effect exists:
  It keeps browser localStorage synchronized with the latest tasks array,
  so the user's list still exists after a page refresh.

  WHY [tasks] is the dependency:
  The app only needs to re-save when tasks actually change.
  */
  useEffect(() => {
    localStorage.setItem("task-manager-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(title) {
    /*
    WHY a new array is created:
    React state updates should be immutable.
    Using spread creates a new reference so React knows to re-render.
    */
    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title,
        done: false,
      },
    ]);
  }

  function handleToggleTask(id) {
    /*
    WHY .map() is used:
    .map() returns a brand-new array.
    That is safer than mutating the existing task object directly.
    */
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function handleDeleteTask(id) {
    /*
    WHY .filter() is used:
    It returns every task except the one being deleted,
    while keeping the update immutable.
    */
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    /*
    WHY this filters out done tasks:
    The requirement is to remove all completed tasks at once.
    */
    setTasks(tasks.filter((task) => !task.done));
  }

  /*
  WHY these values are derived instead of stored:
  They can always be calculated from tasks and filter.
  Keeping them out of state avoids duplicate data and sync problems.
  */
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.done).length;
  const activeTasks = tasks.filter((task) => !task.done).length;

  const visibleTasks = tasks.filter((task) => {
    /*
    WHY this conditional render logic is here:
    The full tasks array stays unchanged.
    Only the visible subset changes based on the selected filter.
    */
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
      <div className="w-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
        <div className="grid lg:grid-cols-[320px_1fr]">
          <aside className="border-b border-slate-800 bg-slate-950 p-6 lg:border-r lg:border-b-0">
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-cyan-400">
              Productivity Hub
            </p>

            <h1 className="text-4xl font-black leading-tight text-white">
              Task Manager
            </h1>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Organize your tasks in a custom dark dashboard layout with clear
              filters, live stats, and saved progress.
            </p>

            <div className="mt-8">
              <AddTaskForm onAddTask={handleAddTask} />
            </div>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => setFilter("all")}
                className={`w-full rounded-2xl px-4 py-3 text-left font-semibold transition ${
                  filter === "all"
                    ? "bg-cyan-500 text-slate-950"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                All Tasks
              </button>

              <button
                onClick={() => setFilter("active")}
                className={`w-full rounded-2xl px-4 py-3 text-left font-semibold transition ${
                  filter === "active"
                    ? "bg-cyan-500 text-slate-950"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                Active Tasks
              </button>

              <button
                onClick={() => setFilter("done")}
                className={`w-full rounded-2xl px-4 py-3 text-left font-semibold transition ${
                  filter === "done"
                    ? "bg-cyan-500 text-slate-950"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                Done Tasks
              </button>
            </div>
          </aside>

          <div className="p-6 md:p-8">
            <TaskStats
              totalTasks={totalTasks}
              activeTasks={activeTasks}
              completedTasks={completedTasks}
              onClearCompleted={handleClearCompleted}
            />

            <div className="mt-6">
              <TaskList
                tasks={visibleTasks}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}