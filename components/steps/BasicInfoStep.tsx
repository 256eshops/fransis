import { useFormContext } from "react-hook-form";
import { locations } from "@/lib/locations";

export function BasicInfoStep() {
  const { register, watch } = useFormContext();
  const district = watch("district");
  const county = watch("county");

  const counties = district ? Object.keys(locations[district as keyof typeof locations] || {}) : [];
  const subCounties = district && county ? locations[district as keyof typeof locations][county as keyof (typeof locations)[keyof typeof locations]] || [] : [];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Basic Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Interviewer code</label>
          <input type="text" {...register("interviewerCode", { required: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input type="date" {...register("date", { required: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Time</label>
          <input type="time" {...register("time", { required: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Outlet ID</label>
          <input type="text" {...register("outletId", { required: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">District</label>
          <select {...register("district", { required: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
            <option value="">Select District</option>
            <option value="Kayunga">Kayunga</option>
            <option value="Wakiso">Wakiso</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">County / constituency</label>
          <select {...register("county", { required: true })} disabled={!district} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border disabled:bg-gray-100">
            <option value="">Select County</option>
            {counties.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Sub-county / town council / municipality division</label>
          <select {...register("subCounty", { required: true })} disabled={!county} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border disabled:bg-gray-100">
            <option value="">Select Sub-county</option>
            {subCounties.map(sc => <option key={sc} value={sc}>{sc}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
