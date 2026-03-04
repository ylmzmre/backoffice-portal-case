import { useState } from "react";
import { useShifts } from "../hooks/useShifts";

export const ShiftEditModal = ({ shift, onClose }: { shift: any; onClose: () => void }) => {
  const { updateShift, isUpdating } = useShifts();

  const [formData, setFormData] = useState(shift);

  const handleSave = () => {
    updateShift(formData, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-[2rem] shadow-xl w-96">
        <h2 className="text-xl font-black mb-4">Vardiyayı Düzenle</h2>

        <input
          className="w-full p-3 border rounded-xl mb-4"
          value={formData.weeklyHours}
          onChange={(e) => setFormData({ ...formData, weeklyHours: e.target.value })}
        />

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 p-3 font-bold text-slate-500">
            İptal
          </button>

          <button
            onClick={handleSave}
            disabled={isUpdating}
            className={`flex-1 p-3 rounded-xl font-bold text-white transition-all ${
              isUpdating ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isUpdating ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Kaydediliyor...
              </span>
            ) : (
              "Kaydet"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
