"use client";

/*
COMPONENT: TaskStats
PURPOSE: Shows live counts for total, active, and completed tasks, plus the clear-completed action.
TYPE: Client Component because it contains a click handler on the button.
PROPS:
- totalTasks: number of all tasks
- activeTasks: number of unfinished tasks
- completedTasks: number of finished tasks
- onClearCompleted: callback that removes every completed task

WHY THIS COMPONENT EXISTS:
This component presents summary information that is derived in TaskBoard.
It keeps the layout modular and separates summary UI from list UI.
*/

export default function TaskStats({
  totalTasks,
  activeTasks,
  completedTasks,
  onClearCompleted,
}) {
  return (
    <section className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total</p>
          <p className="mt-2 text-3xl font-black text-white">{totalTasks}</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Active</p>
          <p className="mt-2 text-3xl font-black text-cyan-400">{activeTasks}</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Completed</p>
          <p className="mt-2 text-3xl font-black text-emerald-400">{completedTasks}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-slate-800 bg-slate-950 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold text-white">Task summary</p>
          <p className="text-sm text-slate-400">
            Your counts update automatically whenever the task list changes.
          </p>
        </div>

        <button
          onClick={onClearCompleted}
          className="rounded-2xl bg-rose-500 px-4 py-3 font-bold text-white transition hover:bg-rose-400"
        >
          Clear Completed
        </button>
      </div>
    </section>
  );
}