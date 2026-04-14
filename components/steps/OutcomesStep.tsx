import { useFormContext } from "react-hook-form";

export function OutcomesStep() {
  const { register, watch } = useFormContext();
  const scenario = watch("scenario");

  if (!scenario) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-6">Primary Outcomes</h2>
        <div className="p-4 bg-yellow-50 text-yellow-800 rounded-md border border-yellow-200">
          Please select a scenario in step 3 to view outcomes.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Primary outcome coding for analysis</h2>
      
      {scenario === "1" && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">1.01. Primary outcome A: ACT dispensed without prior diagnostic testing</label>
            <div className="space-x-4">
              <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_outcome_a")} className="mr-2" /> Yes</label>
              <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_outcome_a")} className="mr-2" /> No</label>
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">1.02. Primary outcome B: ACT dispensed at suboptimal dose</label>
            <div className="space-x-4">
              <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_outcome_b")} className="mr-2" /> Yes</label>
              <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_outcome_b")} className="mr-2" /> No</label>
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">1.03 Eligibility for prevalence denominator</label>
            <p className="text-sm text-gray-600 mb-2">According to the analysis plan, this will include only outlets with tracer ACT (Artemether/Lumefantrine) in stock.</p>
            <input type="text" {...register("s1_eligibility")} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
          </div>
        </div>
      )}

      {scenario === "2" && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">2.01. Primary outcome A: ACT dispensed for child without prior diagnostic testing</label>
            <div className="space-x-4">
              <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_outcome_a")} className="mr-2" /> Yes</label>
              <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_outcome_a")} className="mr-2" /> No</label>
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">2.02. Primary outcome B: ACT dispensed for child at suboptimal dose</label>
            <div className="space-x-4">
              <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_outcome_b")} className="mr-2" /> Yes</label>
              <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_outcome_b")} className="mr-2" /> No</label>
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">1.03 Eligibility for prevalence denominator</label>
            <p className="text-sm text-gray-600 mb-2">According to the analysis plan, this will include only outlets with tracer ACT (Artemether/Lumefantrine) in stock.</p>
            <input type="text" {...register("s2_eligibility")} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
          </div>
        </div>
      )}

      {scenario === "3" && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">3.01. Supplementary outcome: ACT dispensed at suboptimal dose despite valid prescription</label>
            <div className="space-x-4">
              <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s3_outcome_a")} className="mr-2" /> Yes</label>
              <label className="inline-flex items-center"><input type="radio" value="No" {...register("s3_outcome_a")} className="mr-2" /> No</label>
            </div>
          </div>
          <div className="bg-white p-4 rounded border">
            <label className="block font-medium mb-2">1.03 Eligibility for prevalence denominator</label>
            <p className="text-sm text-gray-600 mb-2">According to the analysis plan, this will include only outlets with the prescribed tracer ACT (Artemether/Lumefantrine) in stock.</p>
            <input type="text" {...register("s3_eligibility")} className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
          </div>
        </div>
      )}
    </div>
  );
}
