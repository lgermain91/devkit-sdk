export interface Step {
  id: string;
  name: string;
  duration: number;
  machine: string;
  tools: string[];
  skills: string[];
  description: string;
  dependencies: string[];
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: Step[];
}

export interface Node {
  id: string;
  data: { label: string; duration: number };
  position: { x: number; y: number };
}

export interface Edge {
  id: string;
  source: string;
  target: string;
}
