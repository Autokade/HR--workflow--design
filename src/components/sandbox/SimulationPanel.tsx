import { useSimulation } from '../../hooks/useSimulation';
import { useWorkflowStore } from '../../store/workflowStore';
import type { SimulationStep } from '../../types/workflow.types';

interface Props {
  onClose: () => void;
}

const STATUS_ICON: Record<string, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
};

const NODE_ICONS: Record<string, string> = {
  start: '▶',
  task: '☑',
  approval: '✓',
  automated: '⚡',
  end: '■',
};

export function SimulationPanel({ onClose }: Props) {
  const { nodes, edges } = useWorkflowStore();
  const { result, loading, run, reset } = useSimulation();

  function handleRun() {
    run(nodes, edges);
  }

  return (
    <div className="sim-overlay">
      <div className="sim-panel">
        <div className="sim-header">
          <div className="sim-title">
            <span className="sim-title-icon">⚙</span>
            Workflow Sandbox
          </div>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="sim-body">
          {!result && !loading && (
            <div className="sim-idle">
              <div className="sim-idle-icon">▷</div>
              <p>Run the simulator to validate and execute your workflow step-by-step.</p>
              <div className="sim-meta">
                <span>{nodes.length} nodes</span>
                <span>·</span>
                <span>{edges.length} edges</span>
              </div>
            </div>
          )}

          {loading && (
            <div className="sim-loading">
              <div className="sim-spinner" />
              <p>Executing workflow…</p>
            </div>
          )}

          {result && (
            <div className="sim-result">
              <div className={`sim-status-banner ${result.success ? 'sim-ok' : 'sim-fail'}`}>
                {result.success ? '✓ Workflow executed successfully' : '✕ Workflow has errors'}
              </div>

              {result.errors.length > 0 && (
                <div className="sim-errors">
                  <div className="sim-section-label">VALIDATION ERRORS</div>
                  {result.errors.map((e, i) => (
                    <div key={i} className="sim-error-item">⚠ {e}</div>
                  ))}
                </div>
              )}

              {result.steps.length > 0 && (
                <div className="sim-steps">
                  <div className="sim-section-label">EXECUTION LOG</div>
                  <div className="sim-timeline">
                    {result.steps.map((step, i) => (
                      <SimStep key={step.nodeId} step={step} index={i} total={result.steps.length} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="sim-footer">
          {result && (
            <button className="btn-secondary" onClick={reset}>Reset</button>
          )}
          <button className="btn-primary" onClick={handleRun} disabled={loading}>
            {loading ? 'Running…' : result ? 'Re-run' : 'Run Simulation'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SimStep({ step, index, total }: { step: SimulationStep; index: number; total: number }) {
  return (
    <div className="sim-step">
      <div className="sim-step-connector">
        <div className={`sim-step-dot sim-step-dot-${step.status}`}>
          {STATUS_ICON[step.status]}
        </div>
        {index < total - 1 && <div className="sim-step-line" />}
      </div>
      <div className="sim-step-content">
        <div className="sim-step-header">
          <span className="sim-step-node-icon">{NODE_ICONS[step.nodeType] ?? '●'}</span>
          <span className="sim-step-label">{step.label}</span>
          <span className={`sim-step-badge sim-badge-${step.status}`}>{step.status}</span>
        </div>
        <div className="sim-step-msg">{step.message}</div>
      </div>
    </div>
  );
}
