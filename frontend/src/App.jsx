import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Issues from './pages/Issues';
import IssueForm from './pages/IssueForm';

function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/issues" element={<Issues />} />
        <Route path="/issues/new" element={<IssueForm />} />
        <Route path="/issues/:id/edit" element={<IssueForm />} />
      </Routes>
    </div>
  );
}

export default App;
