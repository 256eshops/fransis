"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";
import { WizardProgress } from "./WizardProgress";
import { BasicInfoStep } from "./steps/BasicInfoStep";
import { OutletDetailsStep } from "./steps/OutletDetailsStep";
import { ScenarioSelectionStep } from "./steps/ScenarioSelectionStep";
import { AssessmentStep } from "./steps/AssessmentStep";
import { OutcomesStep } from "./steps/OutcomesStep";

const STEPS = [
  { id: 1, name: 'Basic Info' },
  { id: 2, name: 'Outlet Details' },
  { id: 3, name: 'Scenario Selection' },
  { id: 4, name: 'Assessment' },
  { id: 5, name: 'Outcomes' }
];

export default function DataCollectionForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const methods = useForm({
    mode: "onChange"
  });

  const { handleSubmit, trigger, reset } = methods;

  const nextStep = async () => {
    let fieldsToValidate: string[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ['interviewerCode', 'date', 'time', 'outletId', 'district', 'county', 'subCounty'];
    } else if (currentStep === 3) {
      fieldsToValidate = ['scenario'];
    }

    const isStepValid = await trigger(fieldsToValidate);
    
    if (isStepValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        alert("Data saved successfully!");
        reset();
        setCurrentStep(1);
        window.scrollTo(0, 0);
      } else {
        alert("Failed to save data.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while saving data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">
      <WizardProgress steps={STEPS} currentStep={currentStep} />
      
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
          
          <div className="min-h-[400px]">
            {currentStep === 1 && <BasicInfoStep />}
            {currentStep === 2 && <OutletDetailsStep />}
            {currentStep === 3 && <ScenarioSelectionStep />}
            {currentStep === 4 && <AssessmentStep />}
            {currentStep === 5 && <OutcomesStep />}
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1 || isSubmitting}
              className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              Previous
            </button>
            
            {currentStep < STEPS.length ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {isSubmitting ? "Saving..." : "Submit Data"}
              </button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
