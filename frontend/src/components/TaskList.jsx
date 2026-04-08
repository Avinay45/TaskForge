import axios from 'axios';

const TaskList = ({ tasks, onEdit, onTaskDeleted, onTaskStatusChange }) => {
  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`http://localhost:5000/api/tasks/${id}`);
        onTaskDeleted();
      } catch (err) {
        alert('Failed to delete task');
      }
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${task.id}`, { status: newStatus });
      onTaskStatusChange();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (!tasks.length) {
    return <div className="no-tasks">No tasks found. Create one!</div>;
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className={`task-card status-${task.status} priority-${task.priority}`}>
          <div className="task-header">
            <h4>{task.title}</h4>
            <div className="badge-group">
              <span className={`badge ${task.priority}`}>{task.priority}</span>
            </div>
          </div>
          <p className="task-desc">{task.description}</p>
          <div className="task-meta">
            {task.due_date && <span>Due: {task.due_date}</span>}
          </div>
          <div className="task-actions">
            <select 
              value={task.status} 
              onChange={e => handleStatusChange(task, e.target.value)}
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button className="delete-btn" onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
