import React from "react";
import type { UseFormRegister } from "react-hook-form";
import type { ShiftFormData } from "../../schemas/shiftSchema";

interface Props {
  isAdmin: boolean;
  users: { id: string; name: string }[];
  register: UseFormRegister<ShiftFormData>;
  initialUserName?: string;
  onUserChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const UserSelector: React.FC<Props> = ({ isAdmin, users, register, initialUserName, onUserChange }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Vardiya Sahibi</label>
    {isAdmin ? (
      <select
        {...register("userId")}
        onChange={onUserChange}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-700 focus:border-blue-500 outline-none transition-all cursor-pointer appearance-none"
      >
        <option value="">Personel Seçiniz...</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>
    ) : (
      <div className="w-full bg-slate-100 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-500">
        {initialUserName || "Kendi Vardiyam"}
      </div>
    )}
  </div>
);
