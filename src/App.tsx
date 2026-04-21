import { Sidebar } from './components/canvas/Sidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import './index.css';

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <WorkflowCanvas />
    </div>
  );
}
