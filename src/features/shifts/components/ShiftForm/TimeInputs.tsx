import React from "react";
import type { UseFormRegister } from "react-hook-form";
import type { ShiftFormData } from "../../schemas/shiftSchema";

interface Props {
  register: UseFormRegister<ShiftFormData>;
}

export const TimeInputs: React.FC<Props> = ({ register }) => (
  <div className="grid grid-cols-2 gap-4">
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Başlangıç</label>
      <input
        type="time"
        {...register("startTime")}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-700 outline-none focus:border-blue-500 transition-all"
      />
    </div>
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bitiş</label>
      <input
        type="time"
        {...register("endTime")}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-700 outline-none focus:border-blue-500 transition-all"
      />
    </div>
  </div>
);
