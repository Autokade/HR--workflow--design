import { useWorkflowStore } from '../../store/workflowStore';
import type { Node } from '@xyflow/react';
import type { StartNodeData } from '../../types/workflow.types';
import { Field, KVEditor } from './FormFields';

export function StartNodeForm({ node }: { node: Node }) {
  const { updateNodeData } = useWorkflowStore();
  const d = node.data as unknown as StartNodeData;

  function update(patch: Partial<StartNodeData>) {
    updateNodeData(node.id, patch as Record<string, unknown>);
  }

  return (
    <div className="node-form">
      <Field
        label="Start Title *"
        value={d.startTitle ?? ''}
        onChange={(e) => update({ startTitle: e.target.value, label: e.target.value })}
        placeholder="e.g. Employee Onboarding"
      />
      <KVEditor
        label="Metadata (key-value pairs)"
        pairs={d.metadata ?? []}
        onChange={(metadata) => update({ metadata })}
      />
    </div>
  );
}
