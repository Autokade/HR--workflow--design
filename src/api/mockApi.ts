import type { MockAutomation, SimulationResult, SimulationStep } from '../types/workflow.types';
import type { Node, Edge } from '@xyflow/react';

// ── GET /automations ──────────────────────────────────────────────────────────
const AUTOMATIONS: MockAutomation[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create JIRA Ticket', params: ['project', 'summary', 'priority'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
  { id: 'trigger_webhook', label: 'Trigger Webhook', params: ['url', 'method', 'payload'] },
];

export async function getAutomations(): Promise<MockAutomation[]> {
  await delay(300);
  return AUTOMATIONS;
}

export function getAutomationById(id: string): MockAutomation | undefined {
  return AUTOMATIONS.find((a) => a.id === id);
}

export async function simulateWorkflow(
  nodes: Node[],
  edges: Edge[]
): Promise<SimulationResult> {
  await delay(800);

  const errors: string[] = [];
  const steps: SimulationStep[] = [];


  const startNodes = nodes.filter((n) => n.type === 'start');
  const endNodes = nodes.filter((n) => n.type === 'end');

  if (startNodes.length === 0) errors.push('No Start Node found.');
  if (startNodes.length > 1) errors.push('Multiple Start Nodes detected.');
  if (endNodes.length === 0) errors.push('No End Node found.');


  const connectedIds = new Set<string>();
  edges.forEach((e) => { connectedIds.add(e.source); connectedIds.add(e.target); });
  nodes.forEach((n) => {
    if (!connectedIds.has(n.id) && nodes.length > 1) {
      errors.push(`Node "${(n.data as any)?.label || n.id}" is disconnected.`);
    }
  });


  const adjList = new Map<string, string[]>();
  nodes.forEach((n) => adjList.set(n.id, []));
  edges.forEach((e) => adjList.get(e.source)?.push(e.target));

  const visited = new Set<string>();
  const recStack = new Set<string>();

  function hasCycle(nodeId: string): boolean {
    visited.add(nodeId);
    recStack.add(nodeId);
    for (const neighbor of adjList.get(nodeId) ?? []) {
      if (!visited.has(neighbor) && hasCycle(neighbor)) return true;
      if (recStack.has(neighbor)) return true;
    }
    recStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && hasCycle(node.id)) {
      errors.push('Cycle detected in workflow graph.');
      break;
    }
  }

  if (errors.length > 0) return { success: false, steps: [], errors };

  // ── Topological execution simulation ──
  const inDegree = new Map<string, number>();
  nodes.forEach((n) => inDegree.set(n.id, 0));
  edges.forEach((e) => inDegree.set(e.target, (inDegree.get(e.target) ?? 0) + 1));

  const queue = nodes.filter((n) => (inDegree.get(n.id) ?? 0) === 0);
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const visited2 = new Set<string>();
  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (visited2.has(curr.id)) continue;
    visited2.add(curr.id);

    const data = curr.data as any;
    const step = buildStep(curr, data);
    steps.push(step);

    edges
      .filter((e) => e.source === curr.id)
      .forEach((e) => {
        const next = nodeMap.get(e.target);
        if (next) queue.push(next);
      });
  }

  return { success: true, steps, errors: [] };
}


function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function buildStep(node: Node, data: any): SimulationStep {
  const type = node.type as string;
  const label = data?.label || data?.title || data?.startTitle || node.id;

  const messages: Record<string, string> = {
    start: `Workflow initiated — "${data?.startTitle || 'Start'}"`,
    task: `Task assigned to ${data?.assignee || 'Unassigned'} — "${data?.title}"`,
    approval: `Approval pending from ${data?.approverRole || 'Manager'} — threshold: ${data?.autoApproveThreshold ?? 0}%`,
    automated: `Executing automation: ${data?.actionId || 'none'}`,
    end: `Workflow complete — ${data?.endMessage || 'Done'}`,
  };

  return {
    nodeId: node.id,
    nodeType: type as any,
    label,
    status: 'success',
    message: messages[type] ?? `Executed node "${label}"`,
  };
}
