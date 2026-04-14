import { useFormContext } from "react-hook-form";

export function ScenarioSelectionStep() {
  const { register } = useFormContext();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Scenario Selection</h2>
      <div>
        <label className="block text-base font-medium text-gray-900 mb-4">Tick one scenario only for this outlet visit:</label>
        <div className="space-y-4">
          <label className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <input type="radio" value="1" {...register("scenario", { required: true })} className="w-5 h-5 text-blue-600 mr-3" /> 
            <span className="font-medium">Scenario 1 (Self-presenting adult patient)</span>
          </label>
          <label className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <input type="radio" value="2" {...register("scenario", { required: true })} className="w-5 h-5 text-blue-600 mr-3" /> 
            <span className="font-medium">Scenario 2 (Pediatric patient not physically presented)</span>
          </label>
          <label className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <input type="radio" value="3" {...register("scenario", { required: true })} className="w-5 h-5 text-blue-600 mr-3" /> 
            <span className="font-medium">Scenario 3 (Supplementary / suboptimal-dose assessment with prescription)</span>
          </label>
        </div>
      </div>
    </div>
  );
}
