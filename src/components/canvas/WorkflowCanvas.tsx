import { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type Node,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowStore } from '../../store/workflowStore';
import { StartNode } from '../nodes/StartNode';
import { TaskNode } from '../nodes/TaskNode';
import { ApprovalNode } from '../nodes/ApprovalNode';
import { AutomatedStepNode } from '../nodes/AutomatedStepNode';
import { EndNode } from '../nodes/EndNode';
import { SimulationPanel } from '../sandbox/SimulationPanel';
import { NodeFormPanel } from '../forms/NodeFormPanel';
import type { NodeType } from '../../types/workflow.types';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};

const defaultNodeData: Record<NodeType, object> = {
  start: { label: 'Start', startTitle: 'New Start', metadata: [] },
  task: { label: 'Task', title: 'New Task', description: '', assignee: '', dueDate: '', customFields: [] },
  approval: { label: 'Approval', title: 'New Approval', approverRole: 'Manager', autoApproveThreshold: 0 },
  automated: { label: 'Automated', title: 'New Action', actionId: '', actionParams: [] },
  end: { label: 'End', endMessage: 'Workflow Complete', summaryFlag: false },
};

let nodeCounter = 100;

export function WorkflowCanvas() {
  const {
    nodes, edges,
    onNodesChange, onEdgesChange, onConnect,
    setSelectedNode, addNode,
    exportWorkflow, importWorkflow, resetWorkflow,
  } = useWorkflowStore();

  const [rfInstance, setRfInstance] = useState<ReactFlowInstance | null>(null);
  const [showSim, setShowSim] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type || !rfInstance || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = rfInstance.screenToFlowPosition({
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      });

      const newNode: Node = {
        id: `${type}-${++nodeCounter}`,
        type,
        position,
        data: { ...defaultNodeData[type] },
      };

      addNode(newNode);
      setSelectedNode(newNode.id);
    },
    [rfInstance, addNode, setSelectedNode]
  );

  function handleExport() {
    const json = exportWorkflow();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => importWorkflow(ev.target?.result as string);
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="canvas-layout">
      {/* ── Top Toolbar ── */}
      <div className="toolbar">
        <div className="toolbar-left">
          <span className="toolbar-title">HR Workflow Designer</span>
          <span className="toolbar-divider" />
          <span className="toolbar-stat">{nodes.length} nodes · {edges.length} edges</span>
        </div>
        <div className="toolbar-right">
          <button className="btn-toolbar" onClick={() => importRef.current?.click()} title="Import JSON">
            ↑ Import
          </button>
          <input ref={importRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
          <button className="btn-toolbar" onClick={handleExport} title="Export JSON">
            ↓ Export
          </button>
          <button className="btn-toolbar btn-reset" onClick={resetWorkflow} title="Reset canvas">
            ⟳ Reset
          </button>
          <button className="btn-toolbar btn-simulate" onClick={() => setShowSim(true)}>
            ▷ Simulate
          </button>
        </div>
      </div>

      {/* ── Main Area ── */}
      <div className="canvas-body">
        <div
          className="rf-wrapper"
          ref={reactFlowWrapper}
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setRfInstance}
            onNodeClick={(_, node) => setSelectedNode(node.id)}
            onPaneClick={() => setSelectedNode(null)}
            deleteKeyCode="Delete"
            fitView
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
              color="#2a2a3a"
            />
            <Controls className="rf-controls" showInteractive={false} />
            <MiniMap
              className="rf-minimap"
              nodeColor={(n) => {
                const colors: Record<string, string> = {
                  start: '#22c55e', task: '#3b82f6', approval: '#a855f7',
                  automated: '#f97316', end: '#ef4444',
                };
                return colors[n.type ?? ''] ?? '#6b7280';
              }}
              maskColor="rgba(10,10,20,0.7)"
            />
          </ReactFlow>
        </div>

        {/* ── Right Form Panel ── */}
        <NodeFormPanel />
      </div>

      {/* ── Simulation Modal ── */}
      {showSim && <SimulationPanel onClose={() => setShowSim(false)} />}
    </div>
  );
}
