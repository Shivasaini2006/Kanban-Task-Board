import { useState, useCallback, useRef } from 'react';

const PRIORITY_OPTIONS = [
  { value: 'high',   label: '🔴 High Priority' },
  { value: 'medium', label: '🟡 Medium Priority' },
  { value: 'low',    label: '🟢 Low Priority' },
];

export default function AddTask({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);

  const triggerShake = useCallback(() => {
    setShake(true);
    inputRef.current?.focus();
    setTimeout(() => setShake(false), 500);
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      triggerShake();
      return;
    }
    onAdd(trimmed, priority);
    setTitle('');
    setPriority('medium');
  }, [title, priority, onAdd, triggerShake]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') handleSubmit(e);
  }, [handleSubmit]);

  return (
    <form className="add-task-form" onSubmit={handleSubmit} aria-label="Add a new task">
      <input
        ref={inputRef}
        id="new-task-input"
        type="text"
        className={`add-task-input${shake ? ' input-shake' : ''}`}
        placeholder="✍️  What needs to be done?"
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={200}
        aria-label="New task title"
        autoComplete="off"
      />

      <select
        id="priority-select"
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
        aria-label="Select priority"
      >
        {PRIORITY_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        id="add-task-btn"
        type="submit"
        className="add-btn"
        aria-label="Add task"
        title={!title.trim() ? 'Type a task title first' : 'Add task to To Do'}
      >
        <span>＋</span>
        <span>Add Task</span>
      </button>
    </form>
  );
}
