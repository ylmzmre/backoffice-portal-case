import React, { useState } from "react";
import type { IShift } from "../../types";
import { ShiftLogs } from "./ShiftLogs";
import { ShiftStats } from "../ShiftStats";

interface Props {
  shifts: IShift[];
  isAdmin: boolean;
  currentUserId: string;
}

export const ShiftHistory: React.FC<Props> = ({ shifts, isAdmin, currentUserId }) => {
  const [activeTab, setActiveTab] = useState<"logs" | "stats">("logs");

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden mt-10">
      <div className="flex bg-slate-50/50 border-b p-2 gap-2">
        <button
          onClick={() => setActiveTab("logs")}
          className={`flex-1 py-3 text-[10px] font-black transition-all rounded-2xl ${
            activeTab === "logs" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400"
          }`}
        >
          📋 VARDİYA KAYITLARI
        </button>
        <button
          onClick={() => setActiveTab("stats")}
          className={`flex-1 py-3 text-[10px] font-black transition-all rounded-2xl ${
            activeTab === "stats" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400"
          }`}
        >
          📊 ANALİZ VE KURALLAR
        </button>
      </div>

      <div className="p-8">
        {activeTab === "logs" ? (
          <ShiftLogs shifts={shifts} isAdmin={isAdmin} currentUserId={currentUserId} />
        ) : (
          <ShiftStats shifts={shifts} isAdmin={isAdmin} currentUserId={currentUserId} />
        )}
      </div>
    </div>
  );
};

export default ShiftHistory;
