"use client";

import { useState } from "react";

/*
COMPONENT: AddTaskForm
PURPOSE: Controlled form that lets the user type a new task and submit it.
TYPE: Client Component because it uses local input state and handles form events.
PROPS:
- onAddTask: function passed down from TaskBoard so this child can send a new task title upward.

WHY THIS COMPONENT EXISTS:
The form only manages the temporary text the user is typing.
It does not own the full task list. That stays in TaskBoard so one parent controls shared state.
*/

export default function AddTaskForm({ onAddTask }) {
  /*
  WHY title is in local state:
  This input is a controlled component, so React state should mirror what the user types.
  Local state is enough here because no other component needs direct access to unfinished typing.
  */
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    /*
    WHY e.preventDefault() is used:
    A form normally reloads the page when submitted.
    This app wants React to handle the submission without losing state or refreshing.
    */
    e.preventDefault();

    const trimmedTitle = title.trim();

    /*
    WHY blank input is rejected:
    The assignment requires validation so empty or whitespace-only tasks are not added.
    */
    if (!trimmedTitle) return;

    /*
    WHY the callback prop is called:
    TaskBoard owns the actual tasks array, so new task data must be sent upward.
    This keeps React's one-way data flow clear and predictable.
    */
    onAddTask(trimmedTitle);

    /*
    WHY the field is reset:
    Clearing the input makes the form ready for the next task right away.
    */
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="task-input" className="block text-sm font-medium text-slate-300">
        Add a new task
      </label>

      <input
        id="task-input"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter your next task..."
        className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
      />

      <button
        type="submit"
        className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-bold text-slate-950 transition hover:bg-cyan-400"
      >
        Add Task
      </button>
    </form>
  );
}