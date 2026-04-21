import type { NodeType } from '../../types/workflow.types';

interface NodeDef {
  type: NodeType;
  label: string;
  icon: string;
  description: string;
  colorClass: string;
}

const NODE_DEFS: NodeDef[] = [
  { type: 'start', label: 'Start', icon: '▶', description: 'Workflow entry point', colorClass: 'palette-start' },
  { type: 'task', label: 'Task', icon: '☑', description: 'Human task step', colorClass: 'palette-task' },
  { type: 'approval', label: 'Approval', icon: '✓', description: 'Manager approval gate', colorClass: 'palette-approval' },
  { type: 'automated', label: 'Automated', icon: '⚡', description: 'System-triggered action', colorClass: 'palette-automated' },
  { type: 'end', label: 'End', icon: '■', description: 'Workflow completion', colorClass: 'palette-end' },
];

export function Sidebar() {
  function onDragStart(e: React.DragEvent, type: NodeType) {
    e.dataTransfer.setData('application/reactflow', type);
    e.dataTransfer.effectAllowed = 'move';
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">Tredence<br /><em>Workflow Studio</em></span>
        </div>
      </div>

      <div className="sidebar-section-label">NODE PALETTE</div>
      <div className="palette-list">
        {NODE_DEFS.map((n) => (
          <div
            key={n.type}
            className={`palette-item ${n.colorClass}`}
            draggable
            onDragStart={(e) => onDragStart(e, n.type)}
            title={`Drag to add ${n.label} node`}
          >
            <span className="palette-icon">{n.icon}</span>
            <div className="palette-info">
              <div className="palette-name">{n.label}</div>
              <div className="palette-desc">{n.description}</div>
            </div>
            <span className="palette-drag-hint">⠿</span>
          </div>
        ))}
      </div>

      <div className="sidebar-section-label">TIPS</div>
      <div className="sidebar-tips">
        <p>• Drag nodes onto the canvas</p>
        <p>• Connect nodes by dragging handles</p>
        <p>• Click a node to edit it</p>
        <p>• Use toolbar to simulate</p>
      </div>
    </aside>
  );
}
