import React from 'react';
import { Step } from '../types/manufacturing';

interface StepDetailProps {
  step: Step | null;
}

export const StepDetail: React.FC<StepDetailProps> = ({ step }) => {
  if (!step) {
    return (
      <div className="p-6 bg-gray-50 rounded-lg text-center text-gray-500">
        Sélectionnez une étape pour voir les détails
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">{step.name}</h2>

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
            Description
          </h3>
          <p className="text-gray-700">{step.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
              Durée
            </h3>
            <p className="text-2xl font-bold text-blue-600">{step.duration} min</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
              Machine
            </h3>
            <p className="text-gray-700 font-medium">{step.machine}</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
            Outils Requis
          </h3>
          <div className="flex flex-wrap gap-2">
            {step.tools.map((tool, idx) => (
              <span
                key={idx}
                className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
            Compétences Requises
          </h3>
          <div className="flex flex-wrap gap-2">
            {step.skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {step.dependencies.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
              Étapes Précédentes
            </h3>
            <p className="text-gray-700 text-sm">
              {step.dependencies.join(', ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
