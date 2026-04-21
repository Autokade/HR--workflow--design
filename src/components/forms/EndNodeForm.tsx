import { useWorkflowStore } from '../../store/workflowStore';
import type { Node } from '@xyflow/react';
import type { EndNodeData } from '../../types/workflow.types';
import { Field, ToggleField } from './FormFields';

export function EndNodeForm({ node }: { node: Node }) {
  const { updateNodeData } = useWorkflowStore();
  const d = node.data as unknown as EndNodeData;

  function update(patch: Partial<EndNodeData>) {
    updateNodeData(node.id, patch as Record<string, unknown>);
  }

  return (
    <div className="node-form">
      <Field
        label="End Message"
        value={d.endMessage ?? ''}
        onChange={(e) => update({ endMessage: e.target.value, label: e.target.value })}
        placeholder="e.g. Onboarding Complete"
      />
      <ToggleField
        label="Enable Summary Report"
        checked={d.summaryFlag ?? false}
        onChange={(summaryFlag) => update({ summaryFlag })}
      />
      <p className="field-hint">
        When enabled, a summary of all completed steps will be generated at workflow completion.
      </p>
    </div>
  );
}
