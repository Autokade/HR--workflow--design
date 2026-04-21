import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { AutomatedStepNodeData } from '../../types/workflow.types';

export function AutomatedStepNode({ data, selected }: NodeProps) {
  const d = data as unknown as AutomatedStepNodeData;
  return (
    <div className={`node node-automated ${selected ? 'node-selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />
      
      <div className="node-header">
        <div className="node-icon-wrapper">⚡</div>
        <div className="node-title-group">
          <div className="node-type-label">AUTOMATED</div>
          <div className="node-title">{d.title || 'System Action'}</div>
        </div>
      </div>

      <div className="node-body">
        {d.actionId ? (
          <div className="node-pill">🔧 {d.actionId}</div>
        ) : (
           <div className="node-pill">⚠️ No action selected</div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}