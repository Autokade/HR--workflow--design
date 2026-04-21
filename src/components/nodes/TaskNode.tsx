import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { TaskNodeData } from '../../types/workflow.types';

export function TaskNode({ data, selected }: NodeProps) {
  const d = data as unknown as TaskNodeData;
  return (
    <div className={`node node-task ${selected ? 'node-selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />
      
      <div className="node-header">
        <div className="node-icon-wrapper">☑</div>
        <div className="node-title-group">
          <div className="node-type-label">TASK</div>
          <div className="node-title">{d.title || 'Task Step'}</div>
        </div>
      </div>

      <div className="node-body">
        {d.assignee && <div className="node-pill">👤 {d.assignee}</div>}
        {d.dueDate && <div className="node-pill">📅 Due: {d.dueDate}</div>}
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}