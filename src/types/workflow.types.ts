export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface MetaKV {
  key: string;
  value: string;
}

export interface StartNodeData {
  label: string;
  startTitle: string;
  metadata: MetaKV[];
}

export interface TaskNodeData {
  label: string;
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: MetaKV[];
}

export interface ApprovalNodeData {
  label: string;
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomationParam {
  key: string;
  value: string;
}

export interface AutomatedStepNodeData {
  label: string;
  title: string;
  actionId: string;
  actionParams: AutomationParam[];
}

export interface EndNodeData {
  label: string;
  endMessage: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export interface MockAutomation {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  label: string;
  status: 'success' | 'error' | 'warning';
  message: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}
