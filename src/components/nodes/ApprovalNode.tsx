import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { ApprovalNodeData } from '../../types/workflow.types';

export function ApprovalNode({ data, selected }: NodeProps) {
  const d = data as unknown as ApprovalNodeData;
  return (
    <div className={`node node-approval ${selected ? 'node-selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />
      
      <div className="node-header">
        <div className="node-icon-wrapper">✓</div>
        <div className="node-title-group">
          <div className="node-type-label">APPROVAL</div>
          <div className="node-title">{d.title || 'Approval Gate'}</div>
        </div>
      </div>

      <div className="node-body">
        {d.approverRole && <div className="node-pill">🧑‍💼 {d.approverRole}</div>}
        {d.autoApproveThreshold !== undefined && d.autoApproveThreshold > 0 && (
          <div className="node-pill">⚡ Auto-Approve: &gt;{d.autoApproveThreshold}%</div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
}