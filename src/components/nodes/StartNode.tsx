import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { StartNodeData } from '../../types/workflow.types';

export function StartNode({ data, selected }: NodeProps) {
  const d = data as unknown as StartNodeData;
  return (
    <div className={`node node-start ${selected ? 'node-selected' : ''}`}>
      <div className="node-header">
        <div className="node-icon-wrapper">▶</div>
        <div className="node-title-group">
          <div className="node-type-label">TRIGGER</div>
          <div className="node-title">{d.startTitle || 'Workflow Entry'}</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}