import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const Dashboard = () => {
  const { logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, by_status: {}, by_priority: {} });
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  const fetchData = async () => {
    try {
      const statsRes = await axios.get('http://localhost:5000/api/tasks/stats');
      setStats(statsRes.data);

      let url = 'http://localhost:5000/api/tasks/';
      const params = new URLSearchParams();
      if (filterStatus) params.append('status', filterStatus);
      if (filterPriority) params.append('priority', filterPriority);
      if (params.toString()) url += `?${params.toString()}`;

      const tasksRes = await axios.get(url);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error('Data fetch error', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filterStatus, filterPriority]);

  return (
    <div className="dashboard">
      <header>
        <h1>TaskForge Dashboard</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>
      
      <section className="stats">
        <div className="stat-card">Total: {stats.total}</div>
        <div className="stat-card">Todo: {stats.by_status.todo || 0}</div>
        <div className="stat-card">In Progress: {stats.by_status['in-progress'] || 0}</div>
        <div className="stat-card">Done: {stats.by_status.done || 0}</div>
      </section>

      <section className="filters">
        <label>Status:
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>
        <label>Priority:
          <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </section>

      <main className="content">
        <div className="form-container">
          <TaskForm 
            editingTask={editingTask} 
            clearEdit={() => setEditingTask(null)}
            onTaskSaved={fetchData} 
          />
        </div>
        <div className="list-container">
          <TaskList 
            tasks={tasks} 
            onEdit={setEditingTask} 
            onTaskDeleted={fetchData} 
            onTaskStatusChange={fetchData}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
