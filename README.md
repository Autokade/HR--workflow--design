# HR Workflow Designer
> Tredence Studio — Full Stack Engineering Intern Case Study  
> React · TypeScript · @xyflow/react · Zustand · Vite

## Quick Start
```bash
npm install && npm run dev
# → http://localhost:5173
```

## Architecture
```
src/
├── api/mockApi.ts              # GET /automations + POST /simulate (local mocks)
├── components/
│   ├── canvas/
│   │   ├── Sidebar.tsx         # Draggable node palette
│   │   └── WorkflowCanvas.tsx  # ReactFlow canvas + toolbar
│   ├── forms/
│   │   ├── FormFields.tsx      # Primitives: Field, KVEditor, Toggle, Select
│   │   ├── NodeFormPanel.tsx   # Renders correct form by node type
│   │   ├── StartNodeForm.tsx / TaskNodeForm.tsx / ApprovalNodeForm.tsx
│   │   ├── AutomatedStepNodeForm.tsx / EndNodeForm.tsx
│   ├── nodes/                  # 5 custom ReactFlow node components
│   └── sandbox/SimulationPanel.tsx  # Step-by-step execution log modal
├── hooks/useSimulation.ts      # Async simulation hook
├── store/workflowStore.ts      # Zustand: nodes, edges, CRUD, export/import
└── types/workflow.types.ts     # All TypeScript interfaces
```

## Design Decisions

**State — Zustand:** Single flat store avoids prop drilling. Direct ReactFlow integration via `applyNodeChanges` / `applyEdgeChanges`.

**Mock API — Local async functions:** `getAutomations()` and `simulateWorkflow()` add artificial delays. Switching to a real API requires changing only these two functions.

**Simulation Engine:**
1. Structural validation (Start/End nodes, disconnected nodes)
2. Cycle detection (DFS with recursion stack)
3. Topological BFS execution → step log

**Form Extensibility:** Adding a new node type = create a `NewForm.tsx` + add one case in `NodeFormPanel.tsx`. Primitive components are reused across all forms.

## Features

| Requirement | Status |
|---|---|
| Drag-and-drop canvas (5 node types) | ✅ |
| Connect / delete nodes & edges | ✅ |
| Start / Task / Approval / Automated / End forms | ✅ |
| Dynamic params from mock /automations | ✅ |
| POST /simulate with cycle detection + topo execution | ✅ |
| Simulation panel with step-by-step log | ✅ |
| Export / Import workflow JSON | ✅ bonus |
| MiniMap + zoom controls | ✅ bonus |

## What I'd Add With More Time
- Undo/Redo (Zustand temporal middleware)
- Conditional edge labels / branching logic
- Node validation errors shown visually on canvas
- Auto-layout (Dagre/ELK)
- Node templates (Onboarding, Leave Approval presets)
- Jest + RTL unit tests; Playwright E2E
- FastAPI + PostgreSQL backend for persistence
