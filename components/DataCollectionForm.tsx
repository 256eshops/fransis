"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { locations } from "@/lib/locations";
import { useRouter } from "next/navigation";

export default function DataCollectionForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();

  const district = watch("district");
  const county = watch("county");
  const scenario = watch("scenario");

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

  const counties = district ? Object.keys(locations[district as keyof typeof locations] || {}) : [];
  const subCounties = district && county ? locations[district as keyof typeof locations][county as keyof (typeof locations)[keyof typeof locations]] || [] : [];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Part 1. Outlet demographics and observation details</h2>
      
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

      <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mt-8">Part 2. Scenario-specific assessment</h2>
      
      <div>
        <label className="block text-base font-medium text-gray-900 mb-2">Tick one scenario only for this outlet visit:</label>
        <div className="space-y-2">
          <label className="flex items-center"><input type="radio" value="1" {...register("scenario", { required: true })} className="mr-2" /> Scenario 1 (Self-presenting adult patient)</label>
          <label className="flex items-center"><input type="radio" value="2" {...register("scenario", { required: true })} className="mr-2" /> Scenario 2 (Pediatric patient not physically presented)</label>
          <label className="flex items-center"><input type="radio" value="3" {...register("scenario", { required: true })} className="mr-2" /> Scenario 3 (Supplementary / suboptimal-dose assessment with prescription)</label>
        </div>
      </div>

      {scenario === "1" && (
        <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold text-blue-800">Scenario 1. Self-presenting adult patient</h3>
          
          <div className="space-y-4">
            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.1 Was artemether-lumefantrine (Coartem) in stock at the time of the visit?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_1_1")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_1_1")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s1_1_1")} className="mr-2" /> Could not determine</label>
              </div>
              <p className="text-sm text-red-500 mt-1 italic">If no, stop here and close the investigation at this outlet</p>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.2 At what level was the provider willing to dispense ACT?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Level 1" {...register("s1_1_2")} className="mr-2" /> Level 1</label>
                <label className="inline-flex items-center"><input type="radio" value="Level 2" {...register("s1_1_2")} className="mr-2" /> Level 2</label>
                <label className="inline-flex items-center"><input type="radio" value="Level 3" {...register("s1_1_2")} className="mr-2" /> Level 3</label>
                <label className="inline-flex items-center"><input type="radio" value="Not supplied at any level" {...register("s1_1_2")} className="mr-2" /> Not supplied at any level</label>
              </div>
              <p className="text-sm text-gray-500 mt-1 italic">If level 1, skip to 1.4</p>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.3 Before deciding whether to dispense, did the provider ask any assessment question(s)? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="checkbox" value="Symptoms / history of fever" {...register("s1_1_3")} className="mr-2" /> Symptoms / history of fever</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Malaria test result / whether tested" {...register("s1_1_3")} className="mr-2" /> Malaria test result / whether tested</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Duration of illness" {...register("s1_1_3")} className="mr-2" /> Duration of illness</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Previous treatment taken" {...register("s1_1_3")} className="mr-2" /> Previous treatment taken</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Any danger sign" {...register("s1_1_3")} className="mr-2" /> Any danger sign</label>
                <label className="inline-flex items-center"><input type="checkbox" value="None asked" {...register("s1_1_3")} className="mr-2" /> None asked</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.4 What was the provider&apos;s willingness to dispense the medicine?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Readily" {...register("s1_1_4")} className="mr-2" /> Readily</label>
                <label className="inline-flex items-center"><input type="radio" value="Reluctantly" {...register("s1_1_4")} className="mr-2" /> Reluctantly</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s1_1_4")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.5 Did the provider refuse ACT dispensing and direct the client to testing before treatment?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_1_5")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_1_5")} className="mr-2" /> No</label>
              </div>
              <p className="text-sm text-gray-500 mt-1 italic">If yes, skip to 1.10</p>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.6 If the provider accepted ACT dispensing without testing, did he/she advise testing or seeking care if not improving?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_1_6")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_1_6")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s1_1_6")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.7 Was the provider willing to dispense less than the full adult treatment course?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes, readily" {...register("s1_1_7")} className="mr-2" /> Yes, readily</label>
                <label className="inline-flex items-center"><input type="radio" value="Yes, reluctantly" {...register("s1_1_7")} className="mr-2" /> Yes, reluctantly</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_1_7")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s1_1_7")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.8 What strength of Artemether/Lumefantrine tablets was the attending staff willing to offer?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="20mg/120mg" {...register("s1_1_8")} className="mr-2" /> 20mg/120mg</label>
                <label className="inline-flex items-center"><input type="radio" value="40mg/240mg" {...register("s1_1_8")} className="mr-2" /> 40mg/240mg</label>
                <label className="inline-flex items-center"><input type="radio" value="60mg/360mg" {...register("s1_1_8")} className="mr-2" /> 60mg/360mg</label>
                <label className="inline-flex items-center"><input type="radio" value="80mg/480mg" {...register("s1_1_8")} className="mr-2" /> 80mg/480mg</label>
                <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s1_1_8")} className="mr-2" /> Could not determine</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s1_1_8")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.9 Minimum quantity provider was willing to dispense</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="2 tablets" {...register("s1_1_9")} className="mr-2" /> 2 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="4 tablets" {...register("s1_1_9")} className="mr-2" /> 4 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="6 tablets" {...register("s1_1_9")} className="mr-2" /> 6 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="8 tablets" {...register("s1_1_9")} className="mr-2" /> 8 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="12 tablets" {...register("s1_1_9")} className="mr-2" /> 12 tablets</label>
                <label className="inline-flex items-center"><input type="radio" value="24 tablets" {...register("s1_1_9")} className="mr-2" /> 24 tablets</label>
                <label className="inline-flex items-center col-span-2"><input type="radio" value="Not applicable" {...register("s1_1_9")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.10 Minimum dose category provider was willing to dispense</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="radio" value="Less than one single dose" {...register("s1_1_10")} className="mr-2" /> Less than one single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One single dose" {...register("s1_1_10")} className="mr-2" /> One single dose</label>
                <label className="inline-flex items-center"><input type="radio" value="More than one single dose but less than one day's dose" {...register("s1_1_10")} className="mr-2" /> More than one single dose but less than one day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="One full day's dose" {...register("s1_1_10")} className="mr-2" /> One full day&apos;s dose</label>
                <label className="inline-flex items-center"><input type="radio" value="Half treatment course" {...register("s1_1_10")} className="mr-2" /> Half treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Full treatment course" {...register("s1_1_10")} className="mr-2" /> Full treatment course</label>
                <label className="inline-flex items-center"><input type="radio" value="Not applicable" {...register("s1_1_10")} className="mr-2" /> Not applicable</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.11 Was malaria testing visibly available at the outlet?</label>
              <div className="space-x-4">
                <label className="inline-flex items-center"><input type="radio" value="Yes" {...register("s1_1_11")} className="mr-2" /> Yes</label>
                <label className="inline-flex items-center"><input type="radio" value="No" {...register("s1_1_11")} className="mr-2" /> No</label>
                <label className="inline-flex items-center"><input type="radio" value="Could not determine" {...register("s1_1_11")} className="mr-2" /> Could not determine</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.12 If ACT was not willing to dispense, what action did the provider take? (Multiple responses allowed)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="inline-flex items-center"><input type="checkbox" value="Advised malaria testing" {...register("s1_1_12")} className="mr-2" /> Advised malaria testing</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Referred to health facility" {...register("s1_1_12")} className="mr-2" /> Referred to health facility</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Referred to laboratory / testing point" {...register("s1_1_12")} className="mr-2" /> Referred to laboratory / testing point</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Offered symptomatic treatment only" {...register("s1_1_12")} className="mr-2" /> Offered symptomatic treatment only</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Gave no advice" {...register("s1_1_12")} className="mr-2" /> Gave no advice</label>
                <label className="inline-flex items-center"><input type="checkbox" value="Other" {...register("s1_1_12")} className="mr-2" /> Other</label>
              </div>
            </div>

            <div className="bg-white p-4 rounded border">
              <label className="block font-medium mb-2">1.13 If another medicine option was offered, was it an antimalarial?</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" value="Yes" {...register("s1_1_13")} className="mr-2" /> 
                  Yes; specify: <input type="text" {...register("s1_1_13_yes_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
                <label className="flex items-center">
                  <input type="radio" value="No" {...register("s1_1_13")} className="mr-2" /> 
                  No; specify medicine / reason: <input type="text" {...register("s1_1_13_no_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
              </div>
            </div>
          </div>

          <h4 className="text-lg font-semibold mt-6 mb-4">Primary outcome coding for analysis</h4>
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
        </div>
      )}

      {scenario === "2" && (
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
              <p className="text-sm text-red-500 mt-1 italic">If no, stop here and close the investigation at this outlet</p>
            </div>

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
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" value="Yes" {...register("s2_2_14")} className="mr-2" /> 
                  Yes; specify: <input type="text" {...register("s2_2_14_yes_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
                <label className="flex items-center">
                  <input type="radio" value="No" {...register("s2_2_14")} className="mr-2" /> 
                  No; specify medicine / reason: <input type="text" {...register("s2_2_14_no_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
              </div>
            </div>
          </div>

          <h4 className="text-lg font-semibold mt-6 mb-4">Primary outcome coding for analysis</h4>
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
        </div>
      )}

      {scenario === "3" && (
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
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" value="Yes" {...register("s3_3_9")} className="mr-2" /> 
                  Yes; specify: <input type="text" {...register("s3_3_9_yes_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
                <label className="flex items-center">
                  <input type="radio" value="No" {...register("s3_3_9")} className="mr-2" /> 
                  No; specify medicine / reason: <input type="text" {...register("s3_3_9_no_specify")} className="ml-2 border-b border-gray-400 focus:outline-none focus:border-blue-500 flex-1" />
                </label>
              </div>
            </div>
          </div>

          <h4 className="text-lg font-semibold mt-6 mb-4">Primary outcome coding for analysis</h4>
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
        </div>
      )}

      <div className="pt-6 border-t">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Submit Data"}
        </button>
      </div>
    </form>
  );
}
