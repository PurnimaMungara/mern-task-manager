
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity, CheckCheck, CircleDashed, ClipboardList,
  ListTodo, Plus, Search, Sparkles, Target,
  CalendarDays, Zap
} from 'lucide-react';

import { taskApi } from './api';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [priority, setPriority] = useState('All');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const params = {};

      if (filter !== 'All') params.status = filter;
      if (priority !== 'All') params.priority = priority;
      if (search.trim()) params.search = search.trim();

      const result = await taskApi.list(params);
      setTasks(result.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filter, priority, search]);

  useEffect(() => {
    const timer = setTimeout(loadTasks, 250);
    return () => clearTimeout(timer);
  }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    pending: tasks.filter(t => t.status === 'Pending').length
  }), [tasks]);

  const percentage = stats.total
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  async function saveTask(data) {
    setSaving(true);

    try {
      if (modal?.task) {
        await taskApi.update(modal.task._id, data);
      } else {
        await taskApi.create(data);
      }

      setModal(null);
      setToast(
        modal?.task
          ? 'Task updated successfully!'
          : 'Task created successfully!'
      );

      await loadTasks();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggle(id) {
    try {
      await taskApi.toggle(id);
      await loadTasks();
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskApi.remove(id);
      setToast('Task deleted successfully!');
      await loadTasks();
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <a className="brand" href="#">
          <span className="brand-mark">
            <CheckCheck size={23} />
          </span>

          <span>
            taskflow
            <small>PERSONAL WORKSPACE</small>
          </span>
        </a>

        <div className="side-label">MENU</div>

        <div className="side-link active">
          <ListTodo size={19} />
          My Tasks
          <span className="side-count">{stats.total}</span>
        </div>

        <div className="sidebar-bottom">
          <div className="avatar">P</div>

          <div>
            <strong>Personal space</strong>
            <small>Your productivity hub</small>
          </div>

          <Sparkles size={17} />
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-area">

        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span> / My Tasks
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            All changes saved
          </div>
        </header>

        <section className="content">

          {/* WELCOME */}

          <div className="welcome-row">

            <div>
              <div className="eyebrow">
                <Sparkles size={15} />
                YOUR PRODUCTIVITY SPACE
              </div>

              <h1>
                Make today <span>count.</span>
              </h1>

              <p className="subtitle">
                Turn your plans into progress. One task at a time.
              </p>
            </div>

            <button
              className="btn btn-primary create-btn"
              onClick={() => setModal({})}
            >
              <Plus size={19} />
              Create New Task
            </button>

          </div>

          {/* FEATURE BANNER */}

          <div className="hero-banner">
            <div className="banner-content">
              <span className="banner-tag">
                <Zap size={14} /> KEEP GOING
              </span>

              <h2>Small steps. Big achievements.</h2>

              <p>
                Every completed task brings you closer to your goals.
                Stay focused and make progress today!
              </p>
            </div>

            <div className="banner-illustration">
              <Target size={95} strokeWidth={1.2} />
              <Sparkles size={24} />
            </div>
          </div>

          {/* STATISTICS */}

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon purple">
                <ClipboardList size={21} />
              </div>

              <span>Total Tasks</span>
              <strong>{stats.total}</strong>
              <small>Tasks in this view</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon amber">
                <CircleDashed size={21} />
              </div>

              <span>Pending Tasks</span>
              <strong>{stats.pending}</strong>
              <small>Ready to complete</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <Target size={21} />
              </div>

              <span>Completed</span>
              <strong>{stats.completed}</strong>
              <small>Great progress!</small>
            </div>

            <div className="stat-card progress-stat">
              <div className="stat-icon blue">
                <Activity size={21} />
              </div>

              <span>Completion Rate</span>
              <strong>{percentage}%</strong>

              <div className="progress-track">
                <i style={{ width: `${percentage}%` }} />
              </div>

              <small>Overall progress</small>
            </div>

          </div>

          {/* TASK SECTION */}

          <section className="tasks-section">

            <div className="section-heading">

              <div>
                <div className="section-title-row">
                  <CalendarDays size={21} />
                  <h2>Your Tasks</h2>
                </div>

                <p>Plan it. Do it. Done.</p>
              </div>

              <span className="task-count">
                {stats.total} TASKS
              </span>

            </div>

            {/* TOOLBAR */}

            <div className="toolbar">

              <div className="tabs">
                {['All', 'Pending', 'Completed'].map(item => (
                  <button
                    key={item}
                    className={
                      filter === item
                        ? 'tab active-tab'
                        : 'tab'
                    }
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="toolbar-controls">

                <div className="search-box">
                  <Search size={17} />

                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search your tasks..."
                  />
                </div>

                <select
                  aria-label="Filter by priority"
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

              </div>
            </div>

            {/* ERROR */}

            {error && (
              <div className="alert-error">
                {error}

                <button onClick={() => setError('')}>
                  Dismiss
                </button>
              </div>
            )}

            {/* TASK LIST */}

            {loading ? (

              <div className="empty-state">
                <div className="loader"></div>
                <p>Getting your tasks ready...</p>
              </div>

            ) : tasks.length > 0 ? (

              <div className="task-list">
                {tasks.map(task => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggle={toggle}
                    onEdit={task => setModal({ task })}
                    onDelete={remove}
                  />
                ))}
              </div>

            ) : (

              <div className="empty-state">

                <div className="empty-icon">
                  <CheckCheck size={30} />
                </div>

                <h3>
                  {search || filter !== 'All' || priority !== 'All'
                    ? 'No matching tasks'
                    : 'Your journey starts here!'}
                </h3>

                <p>
                  {search || filter !== 'All' || priority !== 'All'
                    ? 'Try changing your search or filters.'
                    : 'Create your first task and start achieving your goals.'}
                </p>

                {!search && filter === 'All' && priority === 'All' && (
                  <button
                    className="btn btn-primary"
                    onClick={() => setModal({})}
                  >
                    <Plus size={17} />
                    Add Your First Task
                  </button>
                )}

              </div>

            )}

          </section>

          <footer>
            <Sparkles size={14} />
            Built with care using the MERN stack
            <span>·</span>
            TaskFlow
          </footer>

        </section>
      </main>

      {/* TASK MODAL */}

      {modal && (
        <TaskForm
          initialTask={modal.task}
          onSubmit={saveTask}
          onClose={() => setModal(null)}
          saving={saving}
        />
      )}

      {/* TOAST */}

      {toast && (
        <div className="toast">
          <CheckCheck size={18} />
          {toast}
        </div>
      )}

    </div>
  );
}
