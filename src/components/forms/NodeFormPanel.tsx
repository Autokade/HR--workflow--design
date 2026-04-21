import { useWorkflowStore } from '../../store/workflowStore';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';

export function NodeFormPanel() {
  const { nodes, selectedNodeId, setSelectedNode, deleteNode } = useWorkflowStore();
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="form-panel form-panel-empty">
        <div className="empty-hint">
          <span className="empty-icon">←</span>
          <p>Select a node on the canvas to configure it</p>
        </div>
      </div>
    );
  }

  const typeLabel: Record<string, string> = {
    start: 'Start Node',
    task: 'Task Node',
    approval: 'Approval Node',
    automated: 'Automated Step',
    end: 'End Node',
  };

  return (
    <div className="form-panel">
      <div className="form-panel-header">
        <div>
          <div className="form-panel-type">{typeLabel[selectedNode.type ?? ''] ?? selectedNode.type}</div>
          <div className="form-panel-id">ID: {selectedNode.id}</div>
        </div>
        <div className="form-panel-actions">
          <button
            className="btn-delete"
            onClick={() => deleteNode(selectedNode.id)}
            title="Delete node"
          >
            🗑
          </button>
          <button
            className="btn-close"
            onClick={() => setSelectedNode(null)}
            title="Close panel"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="form-panel-body">
        {selectedNode.type === 'start' && <StartNodeForm node={selectedNode} />}
        {selectedNode.type === 'task' && <TaskNodeForm node={selectedNode} />}
        {selectedNode.type === 'approval' && <ApprovalNodeForm node={selectedNode} />}
        {selectedNode.type === 'automated' && <AutomatedStepNodeForm node={selectedNode} />}
        {selectedNode.type === 'end' && <EndNodeForm node={selectedNode} />}
      </div>
    </div>
  );
}
