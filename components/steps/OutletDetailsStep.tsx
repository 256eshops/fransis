import { useFormContext } from "react-hook-form";

export function OutletDetailsStep() {
  const { register } = useFormContext();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Outlet Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Type of setting</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Urban" {...register("settingType")} className="mr-2" /> Urban</label>
            <label className="inline-flex items-center"><input type="radio" value="Rural" {...register("settingType")} className="mr-2" /> Rural</label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Type of premise</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Community pharmacy" {...register("premiseType")} className="mr-2" /> Community pharmacy</label>
            <label className="inline-flex items-center"><input type="radio" value="Drug shop" {...register("premiseType")} className="mr-2" /> Drug shop</label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Facility name visible / written</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("facilityNameVisible")} className="mr-2" /> Yes</label>
            <label className="inline-flex items-center"><input type="radio" value="No" {...register("facilityNameVisible")} className="mr-2" /> No</label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Licence displayed at premise</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("licenceDisplayed")} className="mr-2" /> Yes</label>
            <label className="inline-flex items-center"><input type="radio" value="No" {...register("licenceDisplayed")} className="mr-2" /> No</label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Gender of dispensing staff</label>
          <div className="mt-2 space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Male" {...register("staffGender")} className="mr-2" /> Male</label>
            <label className="inline-flex items-center"><input type="radio" value="Female" {...register("staffGender")} className="mr-2" /> Female</label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Estimated age bracket of the provider</label>
          <select {...register("providerAge")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
            <option value="">Select Age Bracket</option>
            <option value="Below 30 years">Below 30 years</option>
            <option value="30-45 years">30-45 years</option>
            <option value="Above 45 years">Above 45 years</option>
            <option value="Could not determine">Could not determine</option>
          </select>
        </div>
      </div>
    </div>
  );
}
