import { useFormContext } from "react-hook-form";
import { Scenario1 } from "./scenarios/Scenario1";
import { Scenario2 } from "./scenarios/Scenario2";
import { Scenario3 } from "./scenarios/Scenario3";

export function AssessmentStep() {
  const { watch } = useFormContext();
  const scenario = watch("scenario");

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-6">Scenario Assessment</h2>
      
      {!scenario && (
        <div className="p-4 bg-yellow-50 text-yellow-800 rounded-md border border-yellow-200">
          Please select a scenario in the previous step.
        </div>
      )}

      {scenario === "1" && <Scenario1 />}
      {scenario === "2" && <Scenario2 />}
      {scenario === "3" && <Scenario3 />}
    </div>
  );
}
