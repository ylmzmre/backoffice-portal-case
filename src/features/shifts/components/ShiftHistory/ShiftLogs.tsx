import React, { useState, useMemo } from "react";
import type { IShift } from "../../types";

interface Props {
  shifts: IShift[];
  isAdmin: boolean;
  currentUserId: string;
}

export const ShiftLogs: React.FC<Props> = ({
  shifts,
  isAdmin,
  currentUserId,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filteredLogs = useMemo(() => {
    return shifts
      .filter((s) => isAdmin || s.userId === currentUserId)
      .sort(
        (a, b) => new Date(b.start).getTime() - new Date(a.start).getTime(),
      );
  }, [shifts, isAdmin, currentUserId]);

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const currentItems = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const getStatusBadge = (status: string) => {
    const styles: any = {
      approved: "bg-green-100 text-green-700",
      draft: "bg-amber-100 text-amber-700",
      cancelled: "bg-red-50 text-red-400 border border-red-100",
    };
    const labels: any = {
      approved: "ONAYLI",
      draft: "BEKLEMEDE",
      cancelled: "İPTAL",
    };
    return (
      <span
        className={`${styles[status] || "bg-slate-100"} px-2 py-1 rounded-lg text-[9px] font-black`}
      >
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
              <th className="px-4 pb-2">Zaman</th>
              {isAdmin && <th className="px-4 pb-2">Personel</th>}
              <th className="px-4 pb-2">Başlık</th>
              <th className="px-4 pb-2 text-right">Durum</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((s) => (
              <tr
                key={s.id}
                className={`bg-slate-50/50 hover:bg-slate-50 transition-all rounded-xl ${s.status === "cancelled" ? "opacity-50" : ""}`}
              >
                <td className="p-4 rounded-l-2xl">
                  <div className="text-xs font-bold text-slate-700">
                    {new Date(s.start).toLocaleDateString("tr-TR")}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {new Date(s.start).toLocaleTimeString("tr-TR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    -{" "}
                    {new Date(s.end).toLocaleTimeString("tr-TR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </td>
                {isAdmin && (
                  <td className="p-4 text-[10px] font-black text-blue-600 uppercase tracking-tighter">
                    {s.userName}
                  </td>
                )}
                <td
                  className={`p-4 text-xs ${s.status === "cancelled" ? "line-through" : "font-semibold text-slate-600"}`}
                >
                  {s.title}
                </td>
                <td className="p-4 rounded-r-2xl text-right">
                  {getStatusBadge(s.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">
            Toplam {filteredLogs.length} Kayıt
          </div>
          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="p-2 px-4 rounded-xl text-xs font-black bg-white border shadow-sm disabled:opacity-30 hover:bg-slate-100 transition-all"
            >
              GERİ
            </button>
            <span className="flex items-center px-4 text-xs font-black text-blue-600 bg-blue-50 rounded-xl">
              SAYFA {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="p-2 px-4 rounded-xl text-xs font-black bg-white border shadow-sm disabled:opacity-30 hover:bg-slate-100 transition-all"
            >
              İLERİ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
