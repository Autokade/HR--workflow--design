import { useEffect, useState } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import type { Node } from '@xyflow/react';
import type { AutomatedStepNodeData } from '../../types/workflow.types';
import type { MockAutomation } from '../../types/workflow.types';
import { Field, SelectField } from './FormFields';
import { getAutomations, getAutomationById } from '../../api/mockApi';

export function AutomatedStepNodeForm({ node }: { node: Node }) {
  const { updateNodeData } = useWorkflowStore();
  const d = node.data as unknown as AutomatedStepNodeData;
  const [automations, setAutomations] = useState<MockAutomation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations().then((a) => { setAutomations(a); setLoading(false); });
  }, []);

  function update(patch: Partial<AutomatedStepNodeData>) {
    updateNodeData(node.id, patch as Record<string, unknown>);
  }

  function handleActionChange(actionId: string) {
    const action = getAutomationById(actionId);
    const actionParams = (action?.params ?? []).map((key) => {
      const existing = (d.actionParams ?? []).find((p) => p.key === key);
      return { key, value: existing?.value ?? '' };
    });
    update({ actionId, actionParams });
  }

  function updateParam(key: string, value: string) {
    const next = (d.actionParams ?? []).map((p) =>
      p.key === key ? { ...p, value } : p
    );
    update({ actionParams: next });
  }

  const actionOptions = automations.map((a) => ({ value: a.id, label: a.label }));

  return (
    <div className="node-form">
      <Field
        label="Title *"
        value={d.title ?? ''}
        onChange={(e) => update({ title: e.target.value, label: e.target.value })}
        placeholder="e.g. Send Welcome Email"
        required
      />

      {loading ? (
        <div className="field-hint">Loading automations…</div>
      ) : (
        <SelectField
          label="Action"
          value={d.actionId ?? ''}
          options={actionOptions}
          onChange={(e) => handleActionChange(e.target.value)}
        />
      )}

      {(d.actionParams ?? []).length > 0 && (
        <div className="field">
          <label className="field-label">Action Parameters</label>
          {d.actionParams.map((p) => (
            <div key={p.key} className="param-row">
              <span className="param-key">{p.key}</span>
              <input
                className="field-input param-input"
                placeholder={`Enter ${p.key}…`}
                value={p.value}
                onChange={(e) => updateParam(p.key, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
