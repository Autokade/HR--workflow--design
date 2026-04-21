import { useWorkflowStore } from '../../store/workflowStore';
import type { Node } from '@xyflow/react';
import type { TaskNodeData } from '../../types/workflow.types';
import { Field, TextAreaField, KVEditor } from './FormFields';

export function TaskNodeForm({ node }: { node: Node }) {
  const { updateNodeData } = useWorkflowStore();
  const d = node.data as unknown as TaskNodeData;

  function update(patch: Partial<TaskNodeData>) {
    updateNodeData(node.id, patch as Record<string, unknown>);
  }

  return (
    <div className="node-form">
      <Field
        label="Title *"
        value={d.title ?? ''}
        onChange={(e) => update({ title: e.target.value, label: e.target.value })}
        placeholder="e.g. Collect Documents"
        required
      />
      <TextAreaField
        label="Description"
        value={d.description ?? ''}
        onChange={(e) => update({ description: e.target.value })}
        placeholder="Describe this task..."
        rows={3}
      />
      <Field
        label="Assignee"
        value={d.assignee ?? ''}
        onChange={(e) => update({ assignee: e.target.value })}
        placeholder="e.g. John Doe / HR Team"
      />
      <Field
        label="Due Date"
        type="date"
        value={d.dueDate ?? ''}
        onChange={(e) => update({ dueDate: e.target.value })}
      />
      <KVEditor
        label="Custom Fields"
        pairs={d.customFields ?? []}
        onChange={(customFields) => update({ customFields })}
      />
    </div>
  );
}
