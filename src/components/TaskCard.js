"use client";

/*
COMPONENT: TaskCard
PURPOSE: Displays one task row with its text plus toggle and delete actions.
TYPE: Client Component because it responds to button click events.
PROPS:
- id: unique identifier for this task
- title: text the user entered
- done: boolean showing whether the task is completed
- onToggleTask: callback sent from TaskBoard through TaskList
- onDeleteTask: callback sent from TaskBoard through TaskList

WHY THIS COMPONENT EXISTS:
Each task item gets its own reusable display unit.
This keeps the list clean and makes each interaction easy to isolate.
*/

export default function TaskCard({
  id,
  title,
  done,
  onToggleTask,
  onDeleteTask,
}) {
  /*
  WHY this class is derived instead of stored:
  The visual style depends directly on the done prop.
  Since it can be computed from existing data, it does not need separate state.
  */
  const titleClass = done
    ? "text-slate-500 line-through"
    : "text-white";

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-950 p-4 shadow-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-1 h-4 w-4 rounded-full border-2 ${
              done ? "border-cyan-400 bg-cyan-400" : "border-slate-500"
            }`}
          />

          <div>
            <p className={`text-lg font-semibold ${titleClass}`}>{title}</p>
            <p className="mt-1 text-sm text-slate-400">
              {done ? "Completed task" : "Active task"}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          {/*
          WHY this button calls the parent callback:
          TaskCard does not own task state, so it asks the parent to update the correct task by id.
          */}
          <button
            onClick={() => onToggleTask(id)}
            className={`rounded-2xl px-4 py-2 font-semibold transition ${
              done
                ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                : "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30"
            }`}
          >
            {done ? "Undo" : "Mark Done"}
          </button>

          <button
            onClick={() => onDeleteTask(id)}
            className="rounded-2xl bg-rose-500/20 px-4 py-2 font-semibold text-rose-300 transition hover:bg-rose-500/30"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}