import { useState, useEffect } from 'react';
import axios from 'axios';

const TaskForm = ({ editingTask, clearEdit, onTaskSaved }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('todo');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setDueDate(editingTask.due_date || '');
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
    } else {
      resetForm();
    }
  }, [editingTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
    setStatus('todo');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskData = { title, description, due_date: dueDate, priority, status };
    
    try {
      if (editingTask) {
        await axios.put(`http://localhost:5000/api/tasks/${editingTask.id}`, taskData);
      } else {
        await axios.post('http://localhost:5000/api/tasks/', taskData);
      }
      resetForm();
      clearEdit();
      onTaskSaved();
    } catch (err) {
      console.error('Error saving task', err);
      alert(err.response?.data?.error || 'Failed to save task');
    }
  };

  return (
    <div className="task-form">
      <h3>{editingTask ? 'Edit Task' : 'Create Task'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="form-group">
          <label>Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="button-group">
          <button type="submit">{editingTask ? 'Update' : 'Create'}</button>
          {editingTask && <button type="button" onClick={clearEdit} className="cancel-btn">Cancel</button>}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
