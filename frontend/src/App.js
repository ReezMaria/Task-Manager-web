import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AddTask from './pages/AddTask';
import AllTasks from './pages/AllTasks';
import CompletedTasks from './pages/CompletedTasks';
import PendingTasks from './pages/PendingTasks';

function App() {
  return (
    <Router>
      <div className="container">
        <h2>Student Task Manager</h2>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>All Tasks</Link>
          <Link to="/pending" style={{ marginRight: '10px' }}>Pending</Link>
          <Link to="/completed" style={{ marginRight: '10px' }}>Completed</Link>
          <Link to="/add">Add Task</Link>
        </nav>

        <Routes>
          <Route path="/" element={<AllTasks />} />
          <Route path="/pending" element={<PendingTasks />} />
          <Route path="/completed" element={<CompletedTasks />} />
          <Route path="/add" element={<AddTask />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
