import Column from './Column';

const COLUMNS = [
  { id: 'todo',       label: 'To Do',       icon: '📌', className: 'column-todo' },
  { id: 'inprogress', label: 'In Progress',  icon: '⚡', className: 'column-inprogress' },
  { id: 'done',       label: 'Done',         icon: '✅', className: 'column-done' },
];

export default function TaskBoard({ tasks, onDelete, onUpdate, activeTaskId }) {
  return (
    <main className="board-container">
      <div className="board-columns">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          return (
            <Column
              key={col.id}
              id={col.id}
              label={col.label}
              icon={col.icon}
              className={col.className}
              tasks={colTasks}
              onDelete={onDelete}
              onUpdate={onUpdate}
              activeTaskId={activeTaskId}
            />
          );
        })}
      </div>
    </main>
  );
}
