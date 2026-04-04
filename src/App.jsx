import { useState, useEffect, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import TaskBoard from './components/TaskBoard';
import AddTask from './components/AddTask';
import SearchBar from './components/SearchBar';
import TaskCard from './components/TaskCard';

const STORAGE_KEY = 'kanban_tasks_v1';

const INITIAL_TASKS = [
  { id: '1', title: 'Design new landing page mockup', status: 'todo', priority: 'high' },
  { id: '2', title: 'Set up CI/CD pipeline', status: 'todo', priority: 'medium' },
  { id: '3', title: 'Write unit tests for auth module', status: 'inprogress', priority: 'high' },
  { id: '4', title: 'Review pull requests', status: 'inprogress', priority: 'low' },
  { id: '5', title: 'Update dependencies', status: 'done', priority: 'medium' },
  { id: '6', title: 'Fix navbar mobile alignment', status: 'done', priority: 'low' },
];

function loadTasksFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore parse errors
  }
  return INITIAL_TASKS;
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasksFromStorage);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTask, setActiveTask] = useState(null);

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  // DnD sensors — require 5px movement to start drag
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  // ── CRUD handlers ──────────────────────────────────────────────
  const handleAddTask = useCallback((title, priority) => {
    const newTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: title.trim(),
      status: 'todo',
      priority,
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const handleDeleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleUpdateTask = useCallback((id, updates) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const handleMoveTask = useCallback((taskId, newStatus) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  }, []);

  // ── DnD event handlers ─────────────────────────────────────────
  const handleDragStart = useCallback(({ active }) => {
    const task = tasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  }, [tasks]);

  const handleDragEnd = useCallback(({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const draggedTask = tasks.find(t => t.id === active.id);
    if (!draggedTask) return;

    // over.id can be the column ID ('todo','inprogress','done')
    // or another task ID — in either case resolve the target status
    const validStatuses = ['todo', 'inprogress', 'done'];
    let targetStatus;

    if (validStatuses.includes(over.id)) {
      targetStatus = over.id;
    } else {
      const overTask = tasks.find(t => t.id === over.id);
      targetStatus = overTask ? overTask.status : null;
    }

    if (targetStatus && targetStatus !== draggedTask.status) {
      handleMoveTask(active.id, targetStatus);
    }
  }, [tasks, handleMoveTask]);

  const handleDragCancel = useCallback(() => {
    setActiveTask(null);
  }, []);

  // ── Filter tasks by search query ───────────────────────────────
  const filteredTasks = searchQuery.trim()
    ? tasks.filter(t =>
        t.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : tasks;

  const totalCount = tasks.length;
  const filteredCount = filteredTasks.length;

  return (
    <div className="app">
      {/* Header — branding only */}
      <header className="app-header">
        <div className="header-brand">
          <div className="header-logo">📋</div>
          <div>
            <h1 className="header-title">Kanban Board</h1>
            <p className="header-subtitle">Manage tasks, stay productive</p>
          </div>
        </div>
        <div className="header-meta">
          <span className="total-badge">
            📌 <strong>{totalCount}</strong> {totalCount === 1 ? 'task' : 'tasks'}
          </span>
        </div>
      </header>

      {/* ── Search Section ── */}
      <div className="search-section">
        <div className="search-section-inner">
          <span className="section-label">🔍 Filter Tasks</span>
          <SearchBar query={searchQuery} onChange={setSearchQuery} />
          {searchQuery && (
            <span className="search-result-badge">
              {filteredCount} of {totalCount} matched
            </span>
          )}
        </div>
      </div>

      {/* ── Add Task Section ── */}
      <div className="add-task-section">
        <AddTask onAdd={handleAddTask} />
      </div>

      {/* Board with DnD */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <TaskBoard
          tasks={filteredTasks}
          onDelete={handleDeleteTask}
          onUpdate={handleUpdateTask}
          activeTaskId={activeTask?.id}
        />

        {/* Floating drag overlay */}
        <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
          {activeTask ? (
            <div className="drag-overlay-card">
              <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                {activeTask.title}
              </span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
