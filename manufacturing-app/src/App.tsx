import { useState } from 'react';
import './App.css';
import { WorkflowDiagram } from './components/WorkflowDiagram';
import { StepDetail } from './components/StepDetail';
import { StepList } from './components/StepList';
import { Step, Workflow } from './types/manufacturing';
import { workflows } from './data/sampleWorkflows';

function App() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow>(workflows[0]);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Navigateur de Gammes de Fabrication
          </h1>
          <p className="text-gray-600">
            Explorez et comprenez les processus de fabrication modernes
          </p>
        </div>

        {/* Workflow Selector */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Sélectionnez une gamme de fabrication
          </label>
          <div className="flex gap-4">
            {workflows.map(workflow => (
              <button
                key={workflow.id}
                onClick={() => {
                  setSelectedWorkflow(workflow);
                  setSelectedStep(null);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedWorkflow.id === workflow.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-400'
                }`}
              >
                {workflow.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Diagram */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Diagramme du Flux</h2>
              <WorkflowDiagram
                workflow={selectedWorkflow}
                onStepSelect={setSelectedStep}
                selectedStepId={selectedStep?.id}
              />
            </div>
          </div>

          {/* Right: Step List */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Étapes</h2>
            <StepList
              workflow={selectedWorkflow}
              onStepSelect={setSelectedStep}
              selectedStepId={selectedStep?.id}
            />
          </div>
        </div>

        {/* Bottom: Step Details */}
        {selectedStep && (
          <div className="mt-8">
            <StepDetail step={selectedStep} />
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">
              {selectedWorkflow.steps.length}
            </div>
            <div className="text-gray-600 mt-2">Étapes</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-600">
              {selectedWorkflow.steps.reduce((sum, s) => sum + s.duration, 0)}
            </div>
            <div className="text-gray-600 mt-2">Durée Totale (min)</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">
              {new Set(selectedWorkflow.steps.flatMap(s => s.tools)).size}
            </div>
            <div className="text-gray-600 mt-2">Outils Uniques</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
