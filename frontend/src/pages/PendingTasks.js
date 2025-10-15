import axios from 'axios';
import { useEffect, useState } from 'react';
import TaskList from '../components/TaskList';

function PendingTasks() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks');
    const pending = res.data.filter(t => t.status === 'Pending');
    setTasks(pending);
  };

  const markCompleted = async (id) => {
    await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: 'Completed' });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TaskList tasks={tasks} onDelete={handleDelete} onMarkCompleted={markCompleted} />
  );
}

export default PendingTasks;
