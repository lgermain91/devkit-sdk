import { useState } from 'react';

// Types
interface Step {
  id: string;
  name: string;
  duration: number;
  machine: string;
  tools: string[];
  skills: string[];
  description: string;
  dependencies: string[];
}

interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: Step[];
}

// Sample data
const workflows: Workflow[] = [
  {
    id: 'auto-001',
    name: 'Assemblage Moteur',
    description: 'Assemblage complet d\'un moteur automobile',
    steps: [
      {
        id: 's1',
        name: 'Inspection Pièces',
        duration: 15,
        machine: 'Poste QC-01',
        tools: ['Pied à coulisse'],
        skills: ['Contrôle qualité'],
        description: 'Vérification des pièces entrantes',
        dependencies: [],
      },
      {
        id: 's2',
        name: 'Nettoyage',
        duration: 20,
        machine: 'Bac Ultrason',
        tools: ['Solvant'],
        skills: ['Nettoyage'],
        description: 'Élimination des résidus',
        dependencies: ['s1'],
      },
      {
        id: 's3',
        name: 'Montage Bloc',
        duration: 45,
        machine: 'Poste PA-02',
        tools: ['Clé', 'Perceuse'],
        skills: ['Assemblage'],
        description: 'Assemblage du bloc moteur',
        dependencies: ['s2'],
      },
    ],
  },
  {
    id: 'pcb-001',
    name: 'Fabrication PCB',
    description: 'Fabrication de circuit imprimé',
    steps: [
      {
        id: 'p1',
        name: 'Design et Photogravure',
        duration: 60,
        machine: 'CAO + Photoploteur',
        tools: ['Logiciel CAD'],
        skills: ['Design électronique'],
        description: 'Création du design circuit',
        dependencies: [],
      },
      {
        id: 'p2',
        name: 'Gravure Chimique',
        duration: 45,
        machine: 'Bac Gravure',
        tools: ['Acide ferrique'],
        skills: ['Gravure'],
        description: 'Gravure des pistes',
        dependencies: ['p1'],
      },
    ],
  },
];

export default function App() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow>(workflows[0]);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-gray-900">
          Navigateur de Gammes de Fabrication
        </h1>
        <p className="text-gray-600 mb-8">
          Explorez les processus de fabrication modernes
        </p>

        {/* Workflow selector */}
        <div className="mb-8 flex gap-4">
          {workflows.map(workflow => (
            <button
              key={workflow.id}
              onClick={() => {
                setSelectedWorkflow(workflow);
                setSelectedStep(null);
              }}
              className={`px-4 py-2 rounded font-medium transition ${
                selectedWorkflow.id === workflow.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {workflow.name}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded shadow p-6">
            <div className="text-3xl font-bold text-blue-600">
              {selectedWorkflow.steps.length}
            </div>
            <div className="text-gray-600 text-sm mt-2">Étapes</div>
          </div>
          <div className="bg-white rounded shadow p-6">
            <div className="text-3xl font-bold text-green-600">
              {selectedWorkflow.steps.reduce((sum, s) => sum + s.duration, 0)}
            </div>
            <div className="text-gray-600 text-sm mt-2">Durée Totale (min)</div>
          </div>
          <div className="bg-white rounded shadow p-6">
            <div className="text-3xl font-bold text-purple-600">
              {new Set(selectedWorkflow.steps.flatMap(s => s.tools)).size}
            </div>
            <div className="text-gray-600 text-sm mt-2">Outils Uniques</div>
          </div>
        </div>

        {/* Steps list */}
        <div className="grid grid-cols-2 gap-8">
          <div className="bg-white rounded shadow p-6">
            <h2 className="text-xl font-bold mb-4">Étapes</h2>
            <div className="space-y-2">
              {selectedWorkflow.steps.map(step => (
                <button
                  key={step.id}
                  onClick={() => setSelectedStep(step)}
                  className={`w-full text-left p-3 rounded border transition ${
                    selectedStep?.id === step.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-sm">{step.name}</div>
                  <div className="text-xs text-gray-600">{step.machine}</div>
                  <div className="text-xs text-gray-500 mt-1">{step.duration} min</div>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded shadow p-6">
            {selectedStep ? (
              <>
                <h2 className="text-xl font-bold mb-4">{selectedStep.name}</h2>
                <p className="text-gray-700 mb-4">{selectedStep.description}</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-sm mb-2">Durée</h3>
                    <p className="text-2xl font-bold text-blue-600">{selectedStep.duration} min</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm mb-2">Machine</h3>
                    <p className="text-gray-700">{selectedStep.machine}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm mb-2">Outils</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStep.tools.map((tool, i) => (
                        <span key={i} className="inline-block bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm mb-2">Compétences</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStep.skills.map((skill, i) => (
                        <span key={i} className="inline-block bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-gray-500 text-center py-8">Sélectionnez une étape pour voir les détails</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
