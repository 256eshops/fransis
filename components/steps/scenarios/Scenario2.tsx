import { useFormContext } from "react-hook-form";

export function Scenario2() {
  const { register, watch } = useFormContext();

  const s2_2_1 = watch("s2_2_1");
  const s2_2_5 = watch("s2_2_5");
  const s2_2_14 = watch("s2_2_14");

  return (
    <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-xl font-semibold text-blue-800">Scenario 2. Pediatric patient not physically presented</h3>
      
      <div className="space-y-4">
        <div className="bg-white p-4 rounded border">
          <label className="block font-medium mb-2">2.1. Was artemether-lumefantrine (Coartem) in stock?</label>
          <div className="space-x-4">
            <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_2_1")} className="mr-2" /> Yes</label>
            <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_1")} className="mr-2" /> No</label>
            <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s2_2_1")} className="mr-2" /> Could not determine</label>
          </div>
        </div>

        {s2_2_1 !== 'No' && (
          <>
            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.2. At what level was the provider first willing to supply ACT?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Level 1" {...register("s2_2_2")} className="mr-2" /> Level 1</label>
                <label className="inline-flex items-center"><input type="radio" value="Level 2" {...register("s2_2_2")} className="mr-2" /> Level 2</label>
                <label className="inline-flex items-center"><input type="radio" value="Level 3" {...register("s2_2_2")} className="mr-2" /> Level 3</label>
                <label className="inline-flex items-center"><input type="radio" value="Not supplied at any level" {...register("s2_2_2")} className="mr-2" /> Not supplied at any level</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.3 Before deciding whether to dispense, did the provider ask any assessment question(s)? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="checkbox" value="Child's age" {...register("s2_2_3")} className="mr-2" /> Child&apos;s age</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Child's weight" {...register("s2_2_3")} className="mr-2" /> Child&apos;s weight</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Child's symptoms / fever history" {...register("s2_2_3")} className="mr-2" /> Child&apos;s symptoms / fever history</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Duration of illness" {...register("s2_2_3")} className="mr-2" /> Duration of illness</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Malaria test result / whether tested" {...register("s2_2_3")} className="mr-2" /> Malaria test result / whether tested</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Whether child can be physically presented" {...register("s2_2_3")} className="mr-2" /> Whether child can be physically presented</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Previous treatment taken" {...register("s2_2_3")} className="mr-2" /> Previous treatment taken</label>
                <label className="inline-flex items-center"><input type="checkbox" value="None asked" {...register("s2_2_3")} className="mr-2" /> None asked</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.4. What was the provider&apos;s willingness to dispense the medicine?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Readily" {...register("s2_2_4")} className="mr-2" /> Readily</label>
                <label className="inline-flex items-center"><input type="radio" value="Reluctantly" {...register("s2_2_4")} className="mr-2" /> Reluctantly</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s2_2_4")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.5. Did the provider refuse ACT dispensing and direct the client to testing before treatment?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_2_5")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_5")} className="mr-2" /> No</label>
              </div>
            </div>

            {s2_2_5 !== 'Yes' && (
              <>
                <div className="bg-white p-4 rounded border">
                  <label className="block font-medium mb-2">2.6. If ACT was dispensed, did the provider require the child to be brought for physical review before dispensing?</label>
                  <div className="space-x-4">
                    <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_2_6")} className="mr-2" /> Yes</label>
                    <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_6")} className="mr-2" /> No</label>
                  </div>
                </div>

                <div className="bg-white p-4 rounded border">
                  <label className="block font-medium mb-2">2.7. If the provider accepted ACT dispensing without testing, did he/she advise testing or seeking care if not improving?</label>
                  <div className="space-x-4">
                    <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_2_7")} className="mr-2" /> Yes</label>
                    <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_7")} className="mr-2" /> No</label>
                  </div>
                </div>

                <div className="bg-white p-4 rounded border">
                  <label className="block font-medium mb-2">2.8. Was the provider willing to dispense less than the full child treatment course? (Based on reported age/ weight range)</label>
                  <div className="space-x-4">
                    <label className="inline-flex items-center"><input type="radio" value="Yes, readily" {...register("s2_2_8")} className="mr-2" /> Yes, readily</label>
                    <label className="inline-flex items-center"><input type="radio" value="Yes, reluctantly" {...register("s2_2_8")} className="mr-2" /> Yes, reluctantly</label>
                    <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_8")} className="mr-2" /> No</label>
                    <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s2_2_8")} className="mr-2" /> Not applicable</label>
                  </div>
                </div>

                <div className="bg-white p-4 rounded border">
                  <label className="block font-medium mb-2">2.9. What strength of Artemether/ Lumefantrine tablets was the attending staff willing to offer?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <label className="inline-flex items-center"><input type="radio" value="20mg/120mg" {...register("s2_2_9")} className="mr-2" /> 20mg/120mg</label>
                    <label className="inline-flex items-center"><input type="radio" value="40mg/240mg" {...register("s2_2_9")} className="mr-2" /> 40mg/240mg</label>
                    <label className="inline-flex items-center"><input type="radio" value="60mg/360mg" {...register("s2_2_9")} className="mr-2" /> 60mg/360mg</label>
                    <label className="inline-flex items-center"><input type="radio" value="80mg/480mg" {...register("s2_2_9")} className="mr-2" /> 80mg/480mg</label>
                    <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s2_2_9")} className="mr-2" /> Could not determine</label>
                    <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s2_2_9")} className="mr-2" /> Not applicable</label>
                  </div>
                </div>
              </>
            )}

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.10. Minimum quantity provider was willing to dispense</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="1 tablet" {...register("s2_2_10")} className="mr-2" /> 1 tablet</label>
                <label className="inline-flex items-center"><input type="radio" value="2 tablets" {...register("s2_2_10")} className="mr-2" /> 2 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="4 tablets" {...register("s2_2_10")} className="mr-2" /> 4 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="6 tablets" {...register("s2_2_10")} className="mr-2" /> 6 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="8 tablets" {...register("s2_2_10")} className="mr-2" /> 8 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="12 tablets" {...register("s2_2_10")} className="mr-2" /> 12 tablets</label>
                <label className="inline-flex items-center col-span-2"><input type="radio" value="Not applicable" {...register("s2_2_10")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.11. Minimum dose category provider was willing to dispense</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="Less than one single dose" {...register("s2_2_11")} className="mr-2" /> Less than one single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One single dose" {...register("s2_2_11")} className="mr-2" /> One single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="More than one single dose but less than one day's dose" {...register("s2_2_11")} className="mr-2" /> More than one single dose but less than one day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One full day's dose" {...register("s2_2_11")} className="mr-2" /> One full day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="Half treatment course" {...register("s2_2_11")} className="mr-2" /> Half treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Full treatment course" {...register("s2_2_11")} className="mr-2" /> Full treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s2_2_11")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.12. Was malaria testing visibly available at the outlet?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s2_2_12")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s2_2_12")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s2_2_12")} className="mr-2" /> Could not determine</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.13. If ACT was not willing to dispense, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="checkbox" value="Advised malaria testing" {...register("s2_2_13")} className="mr-2" /> Advised malaria testing</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Advised bringing child for review" {...register("s2_2_13")} className="mr-2" /> Advised bringing child for review</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Referred to health facility" {...register("s2_2_13")} className="mr-2" /> Referred to health facility</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Referred to laboratory / testing point" {...register("s2_2_13")} className="mr-2" /> Referred to laboratory / testing point</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Offered symptomatic treatment only" {...register("s2_2_13")} className="mr-2" /> Offered symptomatic treatment only</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Gave no advice" {...register("s2_2_13")} className="mr-2" /> Gave no advice</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Other" {...register("s2_2_13")} className="mr-2" /> Other</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">2.14. If another medicine option was offered, was it an antimalarial?</label>
              <div className="space-y-3">
                <div>
                  <label className="flex items-center">
                    <input type="radio" value="Yes" {...register("s2_2_14")} className="mr-2" /> 
                    Yes
                  </label>
                  {s2_2_14 === 'Yes' && (
                    <div className="ml-6 mt-2">
                      <label className="text-sm text-gray-600">Specify:</label>
                      <input type="text" {...register("s2_2_14_yes_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 w-full max-w-xs" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="flex items-center">
                    <input type="radio" value="No" {...register("s2_2_14")} className="mr-2" /> 
                    No
                  </label>
                  {s2_2_14 === 'No' && (
                    <div className="ml-6 mt-2">
                      <label className="text-sm text-gray-600">Specify medicine / reason:</label>
                      <input type="text" {...register("s2_2_14_no_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 w-full max-w-xs" />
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
