import React from "react";

interface Props {
  isEdit: boolean;
  isAdmin: boolean;
  status?: string;
  onCancel: () => void;
  onCancelShift?: () => void;
}

export const ActionButtons: React.FC<Props> = ({ isEdit, isAdmin, status, onCancel, onCancelShift }) => {
  const getSubmitButtonText = () => {
    if (!isEdit) {
      return isAdmin ? "Vardiya Ata" : "Onaya Gönder";
    }

    if (isAdmin && status === "draft") {
      return "Vardiyayı Onayla";
    }
    return "Güncellemeleri Kaydet";
  };

  const isApprovalAction = isAdmin && isEdit && status === "draft";

  return (
    <div className="flex flex-col gap-3 pt-4">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 p-4 rounded-2xl font-black text-slate-400 hover:bg-slate-100 transition-all uppercase tracking-tight text-xs"
        >
          Vazgeç
        </button>

        <button
          type="submit"
          className={`flex-[2] p-4 rounded-2xl font-black text-white shadow-lg transition-all uppercase tracking-tight text-xs ${
            isApprovalAction
              ? "bg-green-600 shadow-green-100 hover:bg-green-700 hover:-translate-y-1"
              : "bg-blue-600 shadow-blue-100 hover:bg-blue-700 hover:-translate-y-1"
          } active:translate-y-0`}
        >
          {getSubmitButtonText()}
        </button>
      </div>

      {isAdmin && isEdit && status !== "cancelled" && (
        <button
          type="button"
          onClick={onCancelShift}
          className="focus-visible:ring-4 focus-visible:ring-red-400 focus:outline-none outline-none w-full p-4 text-red-500 font-black hover:bg-red-50 rounded-2xl transition-all uppercase text-[10px] border-2 border-transparent hover:border-red-100 tracking-widest"
        >
          Vardiyayı Sistemden Kaldır / İptal Et
        </button>
      )}
    </div>
  );
};
