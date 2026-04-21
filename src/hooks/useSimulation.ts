import { useState } from 'react';
import { simulateWorkflow } from '../api/mockApi';
import type { SimulationResult } from '../types/workflow.types';
import type { Node, Edge } from '@xyflow/react';

export function useSimulation() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function run(nodes: Node[], edges: Edge[]) {
    setLoading(true);
    setResult(null);
    try {
      const res = await simulateWorkflow(nodes, edges);
      setResult(res);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
  }

  return { result, loading, run, reset };
}
