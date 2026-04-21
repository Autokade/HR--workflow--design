import type { MetaKV } from '../../types/workflow.types';

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Field({ label, ...props }: FieldProps) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <input className="field-input" {...props} />
    </div>
  );
}

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function TextAreaField({ label, ...props }: TextAreaFieldProps) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <textarea className="field-input field-textarea" {...props} />
    </div>
  );
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

export function SelectField({ label, options, ...props }: SelectFieldProps) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <select className="field-input field-select" {...props}>
        <option value="">— Select —</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

interface KVEditorProps {
  label: string;
  pairs: MetaKV[];
  onChange: (pairs: MetaKV[]) => void;
}

export function KVEditor({ label, pairs, onChange }: KVEditorProps) {
  function update(idx: number, field: 'key' | 'value', val: string) {
    const next = [...pairs];
    next[idx] = { ...next[idx], [field]: val };
    onChange(next);
  }

  function add() {
    onChange([...pairs, { key: '', value: '' }]);
  }

  function remove(idx: number) {
    onChange(pairs.filter((_, i) => i !== idx));
  }

  return (
    <div className="field">
      <label className="field-label">{label}</label>
      {pairs.map((p, i) => (
        <div key={i} className="kv-row">
          <input
            className="field-input kv-input"
            placeholder="key"
            value={p.key}
            onChange={(e) => update(i, 'key', e.target.value)}
          />
          <input
            className="field-input kv-input"
            placeholder="value"
            value={p.value}
            onChange={(e) => update(i, 'value', e.target.value)}
          />
          <button className="kv-remove" onClick={() => remove(i)}>✕</button>
        </div>
      ))}
      <button className="btn-add-kv" onClick={add}>+ Add pair</button>
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function ToggleField({ label, checked, onChange }: ToggleFieldProps) {
  return (
    <div className="field field-toggle">
      <label className="field-label">{label}</label>
      <button
        className={`toggle-btn ${checked ? 'toggle-on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}
