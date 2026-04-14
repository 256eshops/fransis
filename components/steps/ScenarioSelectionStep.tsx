import { useFormContext } from "react-hook-form";

export function ScenarioSelectionStep() {
  const { register, watch } = useFormContext();
  const scenario = watch("scenario");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-[10px] uppercase tracking-[0.2em] text-secondary font-bold">Scenario Selection</h2>
        <span className="text-[10px] text-on-surface-variant/50">PROTOCOL_SELECT</span>
      </div>
      
      <div>
        <label className="block text-sm font-bold text-on-surface-variant mb-6">Tick one scenario only for this outlet visit:</label>
        <div className="space-y-4">
          <label className="group flex items-center p-6 rounded-2xl border cursor-pointer transition-all active:scale-[0.98] bg-surface-container-low border-white/5 hover:border-secondary/50 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="1" {...register("scenario", { required: true })} className="hidden" /> 
            <div className="w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors border-outline-variant group-has-[:checked]:border-[#041329]">
              <div className="w-3 h-3 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
            </div>
            <div>
              <span className="font-bold text-primary block text-lg group-has-[:checked]:text-[#041329]">Scenario 1</span>
              <span className="text-sm text-on-surface-variant group-has-[:checked]:text-[#041329]/80">Self-presenting adult patient</span>
            </div>
          </label>
          
          <label className="group flex items-center p-6 rounded-2xl border cursor-pointer transition-all active:scale-[0.98] bg-surface-container-low border-white/5 hover:border-secondary/50 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="2" {...register("scenario", { required: true })} className="hidden" /> 
            <div className="w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors border-outline-variant group-has-[:checked]:border-[#041329]">
              <div className="w-3 h-3 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
            </div>
            <div>
              <span className="font-bold text-primary block text-lg group-has-[:checked]:text-[#041329]">Scenario 2</span>
              <span className="text-sm text-on-surface-variant group-has-[:checked]:text-[#041329]/80">Pediatric patient not physically presented</span>
            </div>
          </label>
          
          <label className="group flex items-center p-6 rounded-2xl border cursor-pointer transition-all active:scale-[0.98] bg-surface-container-low border-white/5 hover:border-secondary/50 has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent">
            <input type="radio" value="3" {...register("scenario", { required: true })} className="hidden" /> 
            <div className="w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors border-outline-variant group-has-[:checked]:border-[#041329]">
              <div className="w-3 h-3 rounded-full bg-[#041329] opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
            </div>
            <div>
              <span className="font-bold text-primary block text-lg group-has-[:checked]:text-[#041329]">Scenario 3</span>
              <span className="text-sm text-on-surface-variant group-has-[:checked]:text-[#041329]/80">Supplementary / suboptimal-dose assessment with prescription</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
