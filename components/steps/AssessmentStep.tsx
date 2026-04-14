import { useFormContext } from "react-hook-form";
import { Scenario1 } from "./scenarios/Scenario1";
import { Scenario2 } from "./scenarios/Scenario2";
import { Scenario3 } from "./scenarios/Scenario3";

export function AssessmentStep() {
  const { watch } = useFormContext();
  const scenario = watch("scenario");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Scenario Assessment</h2>
        <span className="text-[10px] text-on-surface-variant/50">DATA_INGESTION</span>
      </div>
      
      {!scenario && (
        <div className="p-6 bg-error-container/20 text-error rounded-2xl border border-error/30 flex items-center gap-4">
          <span className="material-symbols-outlined">warning</span>
          <span className="font-bold">Please select a scenario in the previous step.</span>
        </div>
      )}

      {scenario === "1" && <Scenario1 />}
      {scenario === "2" && <Scenario2 />}
      {scenario === "3" && <Scenario3 />}
    </div>
  );
}
