
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Flag,
  Clock3
} from 'lucide-react';

function prettyDate(value) {
  if (!value) return 'No due date';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return 'No due date';

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete
}) {
  const isCompleted = task.status === 'Completed';

  const overdue =
    !isCompleted &&
    task.dueDate &&
    new Date(task.dueDate) < new Date(new Date().toDateString());

  const priority = task.priority || 'Medium';

  return (
    <article className={`task-card ${isCompleted ? 'is-complete' : ''}`}>

      {/* COMPLETE TASK */}
      <button
        className={`check-btn ${isCompleted ? 'checked' : ''}`}
        onClick={() => onToggle(task._id)}
        aria-label="Toggle completion"
        title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
      >
        {isCompleted
          ? <CheckCircle2 size={21} />
          : <Circle size={21} />
        }
      </button>

      {/* TASK INFORMATION */}
      <div className="task-main">

        <div className="task-title-row">

          <h3>{task.title}</h3>

          <span className={`priority priority-${priority.toLowerCase()}`}>
            <Flag size={11} />
            {priority}
          </span>

        </div>

        {task.description && (
          <p className="task-description">
            {task.description}
          </p>
        )}

        {/* DATE AND STATUS */}
        <div className="task-meta">

          <span className={overdue ? 'overdue' : ''}>
            <CalendarDays size={14} />
            {prettyDate(task.dueDate)}
          </span>

          {overdue && (
            <span className="overdue">
              <Clock3 size={13} />
              Overdue
            </span>
          )}

          <span className="status-text">
            {isCompleted ? (
              <>
                <CheckCircle2 size={13} />
                Completed
              </>
            ) : (
              <>
                <Clock3 size={13} />
                Pending
              </>
            )}
          </span>

        </div>
      </div>

      {/* EDIT AND DELETE */}
      <div className="task-actions">

        <button
          className="icon-btn"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
          title="Edit task"
        >
          <Pencil size={16} />
        </button>

        <button
          className="icon-btn danger-hover"
          onClick={() => onDelete(task._id)}
          aria-label="Delete task"
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>

      </div>

    </article>
  );
}
