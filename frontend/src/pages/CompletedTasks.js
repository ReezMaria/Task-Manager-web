import axios from 'axios';
import { useEffect, useState } from 'react';
import TaskList from '../components/TaskList';

function CompletedTasks() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks');
    const completed = res.data.filter(t => t.status === 'Completed');
    setTasks(completed);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TaskList tasks={tasks} onDelete={handleDelete} />
  );
}

export default CompletedTasks;
