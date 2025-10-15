import axios from 'axios';
import { useEffect, useState } from 'react';
import TaskList from '../components/TaskList';

function AllTasks() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks');
    setTasks(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditTask(task);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default AllTasks;
