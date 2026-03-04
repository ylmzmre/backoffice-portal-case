import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shiftSchema } from "../../schemas/shiftSchema";
import type { ShiftFormData } from "../../schemas/shiftSchema";

import { UserSelector } from "./UserSelector";
import { TimeInputs } from "./TimeInputs";
import { ActionButtons } from "./ActionButtons";

interface ShiftFormProps {
  initialData: Partial<ShiftFormData> & { id?: string };
  isAdmin: boolean;
  users: { id: string; name: string }[];
  onSubmit: (data: ShiftFormData) => void;
  onCancel: () => void;
  onCancelShift?: (id: string) => void;
}

export const ShiftForm: React.FC<ShiftFormProps> = ({
  initialData,
  isAdmin,
  users,
  onSubmit,
  onCancel,
  onCancelShift,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ShiftFormData>({
    resolver: zodResolver(shiftSchema),
    defaultValues: {
      ...initialData,
      title: initialData.title || "Genel Vardiya",
    },
  });

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const user = users.find((u) => u.id === e.target.value);
    if (user) {
      setValue("userId", user.id);
      setValue("userName", user.name);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-2">
      <UserSelector
        isAdmin={isAdmin}
        users={users}
        register={register}
        initialUserName={initialData.userName}
        onUserChange={handleUserChange}
      />

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Vardiya Notu
        </label>
        <input
          {...register("title")}
          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-700 outline-none focus:border-blue-500 transition-all"
        />
        {errors.title && (
          <p className="text-red-500 text-[10px] font-bold ml-1">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Tarih
        </label>
        <input
          type="date"
          {...register("date")}
          className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold text-slate-700 outline-none focus:border-blue-500"
        />
      </div>

      <TimeInputs register={register} />

      <ActionButtons
        isEdit={!!initialData.id}
        isAdmin={isAdmin}
        status={initialData.status}
        onCancel={onCancel}
        onCancelShift={() => initialData.id && onCancelShift?.(initialData.id)}
      />
    </form>
  );
};
