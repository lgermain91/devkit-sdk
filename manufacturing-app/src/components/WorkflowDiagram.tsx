import React, { useCallback } from 'react';
import ReactFlow, {
  Node,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import type { Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { Workflow, Step } from '../types/manufacturing';

interface WorkflowDiagramProps {
  workflow: Workflow;
  onStepSelect: (step: Step) => void;
  selectedStepId?: string;
}

const CustomNode = ({ data, isSelected }: { data: any; isSelected: boolean }) => (
  <div className={`px-4 py-2 rounded-lg border-2 transition-all ${
    isSelected
      ? 'border-blue-500 bg-blue-50 shadow-lg'
      : 'border-gray-300 bg-white hover:border-blue-300'
  }`}>
    <div className="font-semibold text-sm">{data.label}</div>
    <div className="text-xs text-gray-500">{data.duration}min</div>
  </div>
);

export const WorkflowDiagram: React.FC<WorkflowDiagramProps> = ({
  workflow,
  onStepSelect,
  selectedStepId
}) => {
  const nodeTypes = { custom: CustomNode };

  const getLayoutNodes = (steps: Step[]): Node[] => {
    const levels: { [key: string]: number } = {};
    const visited = new Set<string>();

    const getLevel = (stepId: string): number => {
      if (levels[stepId] !== undefined) return levels[stepId];
      const step = steps.find(s => s.id === stepId);
      if (!step || step.dependencies.length === 0) return 0;

      let maxDepLevel = -1;
      for (const depId of step.dependencies) {
        maxDepLevel = Math.max(maxDepLevel, getLevel(depId));
      }
      levels[stepId] = maxDepLevel + 1;
      return levels[stepId];
    };

    steps.forEach(step => getLevel(step.id));

    const nodesByLevel: { [key: number]: Step[] } = {};
    steps.forEach(step => {
      const level = levels[step.id];
      if (!nodesByLevel[level]) nodesByLevel[level] = [];
      nodesByLevel[level].push(step);
    });

    const nodes: Node[] = [];
    let yOffset = 0;

    Object.keys(nodesByLevel)
      .sort((a, b) => Number(a) - Number(b))
      .forEach((level) => {
        const stepsInLevel = nodesByLevel[Number(level)];
        const xSpacing = 300;
        const ySpacing = 150;
        const xStart = (200 * (stepsInLevel.length - 1)) / -2;

        stepsInLevel.forEach((step, index) => {
          nodes.push({
            id: step.id,
            data: { label: step.name, duration: step.duration },
            position: { x: xStart + index * xSpacing, y: yOffset },
            type: 'custom',
            selected: step.id === selectedStepId,
          });
        });
        yOffset += ySpacing;
      });

    return nodes;
  };

  const getLayoutEdges = (steps: Step[]): Edge[] => {
    const edges: Edge[] = [];
    let edgeId = 0;

    steps.forEach(step => {
      step.dependencies.forEach(depId => {
        edges.push({
          id: `edge-${edgeId++}`,
          source: depId,
          target: step.id,
          markerEnd: { type: MarkerType.ArrowClosed },
          animated: step.id === selectedStepId,
        });
      });
    });

    return edges;
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(getLayoutNodes(workflow.steps));
  const [edges, setEdges, onEdgesChange] = useEdgesState(getLayoutEdges(workflow.steps));

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    const step = workflow.steps.find(s => s.id === node.id);
    if (step) {
      onStepSelect(step);
      setNodes(nodes =>
        nodes.map(n => ({
          ...n,
          selected: n.id === node.id,
        }))
      );
      setEdges(edges =>
        edges.map(e => ({
          ...e,
          animated: e.target === node.id,
        }))
      );
    }
  }, [workflow.steps, onStepSelect]);

  React.useEffect(() => {
    setNodes(getLayoutNodes(workflow.steps));
    setEdges(getLayoutEdges(workflow.steps));
  }, [workflow, selectedStepId]);

  return (
    <div className="w-full h-96 border border-gray-200 rounded-lg overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};
