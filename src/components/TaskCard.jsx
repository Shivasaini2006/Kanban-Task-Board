import { useState, useRef, useEffect, useCallback } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

const PRIORITY_CONFIG = {
  high:   { label: 'High',   dot: '🔴', badgeClass: 'priority-badge-high',   cardClass: 'priority-high' },
  medium: { label: 'Medium', dot: '🟡', badgeClass: 'priority-badge-medium', cardClass: 'priority-medium' },
  low:    { label: 'Low',    dot: '🟢', badgeClass: 'priority-badge-low',    cardClass: 'priority-low' },
};

export default function TaskCard({ task, onDelete, onUpdate, isDragging }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const inputRef = useRef(null);

  const { attributes, listeners, setNodeRef, transform, isDragging: dndIsDragging } = useDraggable({
    id: task.id,
  });

  // Auto-focus the edit input when entering edit mode
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Sync editValue if task title changes externally
  useEffect(() => {
    if (!isEditing) setEditValue(task.title);
  }, [task.title, isEditing]);

  const startEditing = useCallback((e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditValue(task.title);
  }, [task.title]);

  const commitEdit = useCallback(() => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== task.title) {
      onUpdate(task.id, { title: trimmed });
    } else {
      setEditValue(task.title); // revert if empty or unchanged
    }
    setIsEditing(false);
  }, [editValue, task.id, task.title, onUpdate]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitEdit();
    }
    if (e.key === 'Escape') {
      setEditValue(task.title);
      setIsEditing(false);
    }
  }, [commitEdit, task.title]);

  const handleDelete = useCallback((e) => {
    e.stopPropagation();
    onDelete(task.id);
  }, [onDelete, task.id]);

  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${priority.cardClass} ${dndIsDragging || isDragging ? 'is-dragging' : ''}`}
      role="article"
      aria-label={`Task: ${task.title}, Priority: ${priority.label}`}
      {...attributes}
      {...listeners}
    >
      {/* Header row: title or edit input */}
      <div className="task-card-header">
        <div className="task-card-body">
          {isEditing ? (
            <textarea
              ref={inputRef}
              className="task-edit-input"
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={handleKeyDown}
              rows={2}
              aria-label="Edit task title"
              // Prevent drag while editing
              onPointerDown={e => e.stopPropagation()}
            />
          ) : (
            <span
              className="task-title"
              onClick={startEditing}
              title="Click to edit"
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && startEditing(e)}
              aria-label={`Edit task: ${task.title}`}
            >
              {task.title}
            </span>
          )}
        </div>
      </div>

      {/* Footer row: priority badge + delete */}
      <div className="task-card-footer">
        <span className={`priority-badge ${priority.badgeClass}`}>
          {priority.dot} {priority.label}
        </span>
        <div className="task-actions">
          <button
            className="task-delete-btn"
            onClick={handleDelete}
            onPointerDown={e => e.stopPropagation()}
            aria-label={`Delete task: ${task.title}`}
            title="Delete task"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
