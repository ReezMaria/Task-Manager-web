
const TaskList = ({ tasks, onDelete, onEdit, onMarkCompleted }) => {
  return (
    <div>
      {tasks.map(task => (
        <div key={task._id} className="task-card">
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <p>Due: {task.dueDate?.slice(0, 10)}</p>
          <p>Status: {task.status}</p>

          {/* Edit button (only shown if onEdit is passed) */}
          {onEdit && (
            <button onClick={() => onEdit(task)} style={{ marginRight: '8px' }}>
              Edit
            </button>
          )}

          {/* Delete button */}
          <button onClick={() => onDelete(task._id)} style={{ backgroundColor: 'red', marginRight: '8px' }}>
            Delete
          </button>

          {/* Mark as Completed button (only if task is pending and handler is passed) */}
          {onMarkCompleted && task.status === 'Pending' && (
            <button
              onClick={() => onMarkCompleted(task._id)}
              style={{ backgroundColor: 'green', color: 'white' }}
            >
              Mark as Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default TaskList;
