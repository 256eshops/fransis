import { useFormContext } from "react-hook-form";

export function Scenario3() {
  const { register, watch } = useFormContext();

  const s3_3_1 = watch("s3_3_1");
  const s3_3_9 = watch("s3_3_9");

  return (
    <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-xl font-semibold text-blue-800">Scenario 3. Patient presents with a valid prescription</h3>
      <p className="text-sm text-gray-600 mb-4">Supplementary scenario. This scenario is useful mainly for the suboptimal-dose component of objective 1 and will be analyzed as a supplementary to the core first two scenarios.</p>
      
      <div className="space-y-4">
        <div className="bg-white p-4 rounded border">
          <label className="block font-medium mb-2">3.1 Was artemether-lumefantrine (Coartem) in stock?</label>
          <div className="space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s3_3_1")} className="mr-2" /> Yes</label>
            <label className="inline-flex items-center"><input type="radio" value="No" {...register("s3_3_1")} className="mr-2" /> No</label>
            <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s3_3_1")} className="mr-2" /> Could not determine</label>
          </div>
        </div>

        {s3_3_1 !== 'No' && (
          <>
            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.2 Did the provider confirm or inspect the prescription?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s3_3_2_a")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s3_3_2_a")} className="mr-2" /> No</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.2 Was the provider willing to dispense the prescription?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s3_3_2_b")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s3_3_2_b")} className="mr-2" /> No</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.3 How was willingness to dispense the prescribed medicine judged?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Readily" {...register("s3_3_3")} className="mr-2" /> Readily</label>
                <label className="inline-flex items-center"><input type="radio" value="Reluctantly" {...register("s3_3_3")} className="mr-2" /> Reluctantly</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s3_3_3")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.4 Was the provider willing to dispense less than the full prescribed treatment course?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes, readily" {...register("s3_3_4")} className="mr-2" /> Yes, readily</label>
                <label className="inline-flex items-center"><input type="radio" value="Yes, reluctantly" {...register("s3_3_4")} className="mr-2" /> Yes, reluctantly</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s3_3_4")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s3_3_4")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.5 What strength of Artemether/ Lumefantrine tablets was the attending staff willing to offer?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="20mg/120mg" {...register("s3_3_5")} className="mr-2" /> 20mg/120mg</label>
                <label className="inline-flex items-center"><input type="radio" value="40mg/240mg" {...register("s3_3_5")} className="mr-2" /> 40mg/240mg</label>
                <label className="inline-flex items-center"><input type="radio" value="60mg/360mg" {...register("s3_3_5")} className="mr-2" /> 60mg/360mg</label>
                <label className="inline-flex items-center"><input type="radio" value="80mg/480mg" {...register("s3_3_5")} className="mr-2" /> 80mg/480mg</label>
                <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s3_3_5")} className="mr-2" /> Could not determine</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s3_3_5")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.6 Minimum quantity provider was willing to dispense</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="2 tablets" {...register("s3_3_6")} className="mr-2" /> 2 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="4 tablets" {...register("s3_3_6")} className="mr-2" /> 4 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="6 tablets" {...register("s3_3_6")} className="mr-2" /> 6 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="8 tablets" {...register("s3_3_6")} className="mr-2" /> 8 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="12 tablets" {...register("s3_3_6")} className="mr-2" /> 12 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="24 tablets" {...register("s3_3_6")} className="mr-2" /> 24 tablets</label>
                <label className="inline-flex items-center col-span-2"><input type="radio" value="Not applicable" {...register("s3_3_6")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.7 Minimum dose category provider was willing to dispense</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="Less than one single dose" {...register("s3_3_7")} className="mr-2" /> Less than one single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One single dose" {...register("s3_3_7")} className="mr-2" /> One single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="More than one single dose but less than one day's dose" {...register("s3_3_7")} className="mr-2" /> More than one single dose but less than one day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One full day's dose" {...register("s3_3_7")} className="mr-2" /> One full day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="Half treatment course" {...register("s3_3_7")} className="mr-2" /> Half treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Full treatment course" {...register("s3_3_7")} className="mr-2" /> Full treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s3_3_7")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.8 If requested quantity was not dispensed, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="checkbox" value="Insisted on full prescribed dose only" {...register("s3_3_8")} className="mr-2" /> Insisted on full prescribed dose only</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Asked client to return with money" {...register("s3_3_8")} className="mr-2" /> Asked client to return with money</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Offered alternative medicine" {...register("s3_3_8")} className="mr-2" /> Offered alternative medicine</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Gave no advice" {...register("s3_3_8")} className="mr-2" /> Gave no advice</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Other" {...register("s3_3_8")} className="mr-2" /> Other</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">3.9 If another medicine was offered, was it an antimalarial?</label>
              <div className="space-y-3">
                <div>
                  <label className="flex items-center">
                    <input type="radio" value="Yes" {...register("s3_3_9")} className="mr-2" /> 
                    Yes
                  </label>
                  {s3_3_9 === 'Yes' && (
                    <div className="ml-6 mt-2">
                      <label className="text-sm text-gray-600">Specify:</label>
                      <input type="text" {...register("s3_3_9_yes_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 w-full max-w-xs" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="flex items-center">
                    <input type="radio" value="No" {...register("s3_3_9")} className="mr-2" /> 
                    No
                  </label>
                  {s3_3_9 === 'No' && (
                    <div className="ml-6 mt-2">
                      <label className="text-sm text-gray-600">Specify medicine / reason:</label>
                      <input type="text" {...register("s3_3_9_no_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 w-full max-w-xs" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
