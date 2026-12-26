import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState('');
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = `${import.meta.env.VITE_API_URL}/api/tasks`;

  // Fetch tasks from MongoDB
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch tasks');

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError('Backend connection failed. Please check server.');
    } finally {
      setLoading(false);
    }
  };

  // Add or update task
  const addTask = async () => {
    if (!task.trim()) return;

    try {
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const response = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: task })
      });

      if (!response.ok) throw new Error('Task operation failed');

      const savedTask = await response.json();

      if (editId) {
        setTasks(tasks.map(item =>
          item._id === editId ? savedTask : item
        ));
      } else {
        setTasks([savedTask, ...tasks]);
      }

      setTask('');
      setEditId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // Edit task
  const editTask = (item) => {
    setTask(item.title);
    setEditId(item._id);
  };

  // Complete or undo task
  const toggleTask = async (item) => {
    try {
      const response = await fetch(`${API_URL}/${item._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !item.completed })
      });

      if (!response.ok) throw new Error('Update failed');

      const updatedTask = await response.json();

      setTasks(tasks.map(t =>
        t._id === item._id ? updatedTask : t
      ));
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Delete failed');

      setTasks(tasks.filter(item => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Daily Task Manager</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <main className="container">
        <h2>My Tasks</h2>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            {editId ? 'Update Task' : 'Add Task'}
          </button>
        </div>

        {error && <p>{error}</p>}

        <div className="stats">
          <div>
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div>
            <h3>{tasks.filter(t => !t.completed).length}</h3>
            <p>Pending</p>
          </div>

          <div>
            <h3>{tasks.filter(t => t.completed).length}</h3>
            <p>Completed</p>
          </div>
        </div>

        <h2>Task List</h2>

        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty">No tasks yet. Add your first task!</p>
        ) : (
          tasks.map(item => (
            <div className="task-item" key={item._id}>
              <span className={item.completed ? 'done' : ''}>
                {item.title}
              </span>

              <div>
                <button onClick={() => editTask(item)}>
                  Edit
                </button>

                <button onClick={() => toggleTask(item)}>
                  {item.completed ? 'Undo' : 'Complete'}
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default App;
