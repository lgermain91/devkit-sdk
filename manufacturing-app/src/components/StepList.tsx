import React, { useState } from 'react';
import { Step, Workflow } from '../types/manufacturing';

interface StepListProps {
  workflow: Workflow;
  onStepSelect: (step: Step) => void;
  selectedStepId?: string;
}

export const StepList: React.FC<StepListProps> = ({
  workflow,
  onStepSelect,
  selectedStepId
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSteps = workflow.steps.filter(
    step =>
      step.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      step.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      step.machine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <input
          type="text"
          placeholder="Rechercher une étape..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredSteps.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Aucune étape trouvée</p>
        ) : (
          filteredSteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => onStepSelect(step)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                selectedStepId === step.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">
                    {index + 1}. {step.name}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{step.machine}</div>
                  <div className="text-xs text-gray-500 mt-1">{step.duration} min</div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold">
                    {step.dependencies.length === 0 ? 'Départ' : `Étape ${step.dependencies[0]}`}
                  </span>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
