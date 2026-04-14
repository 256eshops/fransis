import { CheckCircle2 } from "lucide-react";

export function WizardProgress({ steps, currentStep }: { steps: { id: number, name: string }[], currentStep: number }) {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol role="list" className="space-y-4 md:flex md:space-y-0 md:space-x-8">
        {steps.map((step) => (
          <li key={step.name} className="md:flex-1">
            <div className={`group flex flex-col border-l-4 py-2 pl-4 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4 transition-colors ${
              currentStep > step.id ? 'border-blue-600' : currentStep === step.id ? 'border-blue-600' : 'border-gray-200'
            }`}>
              <span className={`text-sm font-medium transition-colors ${
                currentStep > step.id ? 'text-blue-600' : currentStep === step.id ? 'text-blue-600' : 'text-gray-500'
              }`}>
                Step {step.id}
              </span>
              <span className="text-sm font-medium">{step.name}</span>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
}
