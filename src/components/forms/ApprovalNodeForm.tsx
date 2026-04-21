import { useWorkflowStore } from '../../store/workflowStore';
import type { Node } from '@xyflow/react';
import type { ApprovalNodeData } from '../../types/workflow.types';
import { Field, SelectField } from './FormFields';

const APPROVER_ROLES = [
  { value: 'Manager', label: 'Manager' },
  { value: 'HRBP', label: 'HRBP' },
  { value: 'Director', label: 'Director' },
  { value: 'VP', label: 'VP' },
  { value: 'CEO', label: 'CEO' },
];

export function ApprovalNodeForm({ node }: { node: Node }) {
  const { updateNodeData } = useWorkflowStore();
  const d = node.data as unknown as ApprovalNodeData;

  function update(patch: Partial<ApprovalNodeData>) {
    updateNodeData(node.id, patch as Record<string, unknown>);
  }

  return (
    <div className="node-form">
      <Field
        label="Title *"
        value={d.title ?? ''}
        onChange={(e) => update({ title: e.target.value, label: e.target.value })}
        placeholder="e.g. Manager Approval"
        required
      />
      <SelectField
        label="Approver Role"
        value={d.approverRole ?? ''}
        options={APPROVER_ROLES}
        onChange={(e) => update({ approverRole: e.target.value })}
      />
      <Field
        label="Auto-Approve Threshold (%)"
        type="number"
        min={0}
        max={100}
        value={d.autoApproveThreshold ?? 0}
        onChange={(e) => update({ autoApproveThreshold: Number(e.target.value) })}
        placeholder="0–100"
      />
      <p className="field-hint">
        If score exceeds threshold, the step is auto-approved without manual review.
      </p>
    </div>
  );
}
