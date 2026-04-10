import TaskCard from "./TaskCard";

/*
COMPONENT: TaskList
PURPOSE: Renders the current filtered list of tasks.
TYPE: Server-compatible component because it does not use hooks or browser APIs directly.
PROPS:
- tasks: array of already-filtered tasks to display
- onToggleTask: callback for marking one task done or not done
- onDeleteTask: callback for removing one task

WHY THIS COMPONENT EXISTS:
This separates list rendering from state management.
TaskBoard decides what data should be shown, and TaskList focuses only on display structure.
*/

export default function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  /*
  WHY conditional rendering is used:
  When there are no visible tasks for the current filter, the UI should explain that state
  instead of showing an empty blank area.
  */
  if (tasks.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/60 p-10 text-center">
        <p className="text-lg font-semibold text-white">No tasks to show</p>
        <p className="mt-2 text-sm text-slate-400">
          Try adding a new task or switching to a different filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/*
      WHY .map() is used:
      React needs to turn each task object into a visible TaskCard component.
      .map() is the cleanest way to transform an array of data into an array of UI elements.
      */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}