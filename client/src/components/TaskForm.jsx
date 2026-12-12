
import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Save,
  CalendarDays,
  Flag,
  FileText,
  Type,
  Sparkles
} from 'lucide-react';

const empty = {
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: ''
};

function formatDate(value) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export default function TaskForm({
  initialTask,
  onSubmit,
  onClose,
  saving
}) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(
      initialTask
        ? {
            title: initialTask.title || '',
            description: initialTask.description || '',
            priority: initialTask.priority || 'Medium',
            dueDate: formatDate(initialTask.dueDate)
          }
        : empty
    );

    setError('');
  }, [initialTask]);

  function change(e) {
    const { name, value } = e.target;

    setForm(current => ({
      ...current,
      [name]: value
    }));

    setError('');
  }

  async function submit(e) {
    e.preventDefault();

    if (form.title.trim().length < 2) {
      setError('Please enter at least 2 characters for the task title.');
      return;
    }

    setError('');

    await onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null
    });
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <form className="task-form" onSubmit={submit}>

        {/* HEADER */}
        <div className="modal-heading">

          <div>
            <span className="eyebrow">
              <Sparkles size={13} />
              TASK MANAGEMENT
            </span>

            <h2>
              {initialTask ? 'Edit your task' : 'Create a new task'}
            </h2>

            <p className="form-subtitle">
              {initialTask
                ? 'Update your task details and stay organized.'
                : 'Turn your ideas into actions. Start planning today.'}
            </p>
          </div>

          <button
            type="button"
            className="icon-btn close-btn"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            <X size={20} />
          </button>

        </div>

        {/* TITLE */}
        <label className="form-label">
          <span className="field-heading">
            <Type size={15} />
            Task title
            <span className="required">*</span>
          </span>

          <input
            autoFocus
            name="title"
            value={form.title}
            onChange={change}
            maxLength="100"
            minLength="2"
            placeholder="e.g. Prepare project presentation"
            required
          />

          <small className="field-hint">
            Give your task a clear and meaningful title.
          </small>
        </label>

        {/* DESCRIPTION */}
        <label className="form-label">
          <span className="field-heading">
            <FileText size={15} />
            Description
            <span className="optional">(Optional)</span>
          </span>

          <textarea
            name="description"
            value={form.description}
            onChange={change}
            maxLength="1000"
            rows="4"
            placeholder="What do you want to accomplish?"
          />

          <small className="field-hint">
            {form.description.length}/1000 characters
          </small>
        </label>

        {/* PRIORITY AND DATE */}
        <div className="form-grid">

          <label className="form-label">
            <span className="field-heading">
              <Flag size={15} />
              Priority
            </span>

            <select
              name="priority"
              value={form.priority}
              onChange={change}
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </label>

          <label className="form-label">
            <span className="field-heading">
              <CalendarDays size={15} />
              Due date
            </span>

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={change}
            />
          </label>

        </div>

        {/* ERROR */}
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="form-actions">

          <button
            type="button"
            className="btn btn-ghost"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {initialTask
              ? <Save size={16} />
              : <Plus size={17} />
            }

            {saving
              ? 'Saving...'
              : initialTask
                ? 'Save changes'
                : 'Create task'
            }
          </button>

        </div>

      </form>
    </div>
  );
}
