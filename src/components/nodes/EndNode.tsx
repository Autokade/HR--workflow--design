import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { EndNodeData } from '../../types/workflow.types';

export function EndNode({ data, selected }: NodeProps) {
  const d = data as unknown as EndNodeData;
  return (
    <div className={`node node-end ${selected ? 'node-selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />
      <div className="node-header">
        <div className="node-icon-wrapper">■</div>
        <div className="node-title-group">
          <div className="node-type-label">COMPLETION</div>
          <div className="node-title">{d.endMessage || 'End Process'}</div>
        </div>
      </div>
      {d.summaryFlag && (
        <div className="node-body">
          <div className="node-pill">📋 Generate Summary</div>
        </div>
      )}
    </div>
  );
}