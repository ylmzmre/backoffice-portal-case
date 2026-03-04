import React, { memo, useState, useMemo, useCallback } from "react";

const ROW_HEIGHT = 80;
const VISIBLE_ROWS = 10;

interface AdminStatsTableProps {
  data: {
    data: any[];
    rules: {
      MIN_WEEKLY: number;
      MAX_WEEKLY: number;
      MAX_DAILY: number;
    };
  };
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

const AdminStatsRow = memo(({ item, rules }: { item: any; rules: any }) => {
  const isOptimistic = String(item.id).includes("temp");

  const isOverMax = item.weeklyHours > rules.MAX_WEEKLY;
  const isUnderMin = item.weeklyHours < rules.MIN_WEEKLY;

  return (
    <tr
      style={{ height: ROW_HEIGHT }}
      className={`bg-white border transition-all rounded-2xl ${
        isOptimistic ? "opacity-50 grayscale bg-slate-50" : "hover:shadow-md"
      }`}
    >
      <td className="px-6 rounded-l-2xl border-y border-l">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">
            {item.userName
              .split(" ")
              .map((n: any) => n[0])
              .join("")}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-700">{item.userName}</span>
            {isOptimistic && <span className="text-[10px] animate-pulse text-blue-500 font-black">EŞİTLENİYOR...</span>}
          </div>
        </div>
      </td>

      <td className="px-6 border-y text-center">
        <span
          className={`font-black text-lg ${isOverMax ? "text-red-500" : isUnderMin ? "text-orange-500" : "text-emerald-500"}`}
        >
          {item.weeklyHours}
          <small className="text-[10px] ml-1 text-slate-400">saat/hafta</small>
        </span>
      </td>

      <td className="px-6 border-y text-center">
        <div className="flex justify-center gap-1">
          {item.violatedDays?.length > 0 ? (
            <span className="px-2 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold">
              {item.violatedDays.length} İhlal
            </span>
          ) : (
            <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold">Sorunsuz</span>
          )}
        </div>
      </td>

      <td className="px-6 rounded-r-2xl border-y border-r text-right">
        <button
          disabled={isOptimistic}
          className="p-2 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-xl transition-colors disabled:opacity-30"
        >
          <span className="text-xs font-bold">Sil</span>
        </button>
      </td>
    </tr>
  );
});

export const AdminStatsTable = memo(({ data: rootData }: AdminStatsTableProps) => {
  const { data, rules } = rootData;
  const [scrollTop, setScrollTop] = useState(0);

  const onScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const { visibleItems, offset } = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 2);
    const end = Math.min(data.length, start + VISIBLE_ROWS + 4);

    return {
      visibleItems: data.slice(start, end),
      offset: start * ROW_HEIGHT,
    };
  }, [scrollTop, data]);

  return (
    <div
      className="relative overflow-auto border-2 border-slate-100 rounded-[2.5rem] bg-white no-scrollbar shadow-inner"
      style={{ height: VISIBLE_ROWS * ROW_HEIGHT + 40 }}
      onScroll={onScroll}
    >
      <div style={{ height: data.length * ROW_HEIGHT, position: "relative" }}>
        <div className="w-full absolute top-0 left-0 p-6" style={{ transform: `translateY(${offset}px)` }}>
          <table className="w-full border-separate border-spacing-y-4">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-6 text-left pb-2">Personel</th>
                <th className="px-6 text-center pb-2">Toplam Mesai</th>
                <th className="px-6 text-center pb-2">Durum</th>
                <th className="px-6 text-right pb-2">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((item) => (
                <AdminStatsRow key={item.id} item={item} rules={rules} />
              ))}
            </tbody>
          </table>

          {data.length === 0 && (
            <div className="py-20 text-center text-slate-400 font-bold">Gösterilecek veri bulunamadı.</div>
          )}
        </div>
      </div>
    </div>
  );
});
