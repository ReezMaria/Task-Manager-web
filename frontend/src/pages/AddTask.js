import axios from 'axios';
import { useState } from 'react';

function AddTask() {
  const [task, setTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending',
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/tasks', task);
    setTask({ title: '', description: '', dueDate: '', status: 'Pending' });
    alert('Task added!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={task.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={task.description} onChange={handleChange} />
      <input name="dueDate" type="date" value={task.dueDate} onChange={handleChange} />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;
