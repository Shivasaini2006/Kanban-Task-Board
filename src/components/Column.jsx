import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';

export default function Column({ id, label, icon, className, tasks, onDelete, onUpdate, activeTaskId }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section
      className={`column ${className} ${isOver ? 'drag-over' : ''}`}
      aria-label={label}
    >
      {/* Column header */}
      <div className="column-header">
        <div className="column-title-group">
          <span className="column-icon" role="img" aria-label={label}>{icon}</span>
          <h2 className="column-title">{label}</h2>
        </div>
        <span className="column-badge" aria-label={`${tasks.length} tasks`}>
          {tasks.length}
        </span>
      </div>

      {/* Drop zone + task list */}
      <div className="column-body" ref={setNodeRef}>
        {tasks.length === 0 ? (
          <div className="column-empty">
            <span className="column-empty-icon">
              {id === 'todo' ? '🗒️' : id === 'inprogress' ? '🚀' : '🎉'}
            </span>
            <span>
              {id === 'done'
                ? 'Completed tasks will appear here'
                : 'Drop tasks here or add new ones'}
            </span>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onUpdate={onUpdate}
              isDragging={task.id === activeTaskId}
            />
          ))
        )}
      </div>
    </section>
  );
}
