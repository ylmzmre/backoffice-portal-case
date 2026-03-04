import { StatCard } from "./StatCard";

export const StaffStatsCards = ({ myData, rules }: any) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-500">
    <StatCard
      title="Haftalık Mesai"
      variant={myData.isOverMax ? "danger" : myData.isUnderMin ? "warning" : "default"}
      footer={`Limit: ${rules.MIN_WEEKLY} - ${rules.MAX_WEEKLY} Saat`}
    >
      <div className="text-4xl font-black text-slate-800">
        {myData.weeklyHours} <span className="text-sm text-slate-400">s</span>
      </div>
    </StatCard>

    <StatCard
      title="Günlük Limit İhlali"
      variant={myData.violatedDays.length > 0 ? "danger" : "default"}
      footer="Maksimum günlük sınır 12 saattir."
    >
      {myData.violatedDays.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-2">
          {myData.violatedDays.map((v: any, i: number) => (
            <div
              key={i}
              className="text-xs font-black text-red-600 bg-white border border-red-200 px-3 py-1 rounded-xl"
            >
              {v.date}: {v.hours}s
            </div>
          ))}
        </div>
      ) : (
        <span className="text-xl font-black text-green-600">TEMİZ</span>
      )}
    </StatCard>

    <StatCard title="Sistem Notu">
      <div
        className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${myData.isUnderMin || myData.isOverMax || myData.violatedDays.length > 0 ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      </div>
      <p className="text-[11px] font-medium text-slate-500 leading-relaxed text-center">
        {myData.isOverMax
          ? "Maksimum haftalık çalışma süresini aştınız."
          : myData.isUnderMin
            ? "Minimum 25 saat hedefine henüz ulaşamadınız."
            : myData.violatedDays.length > 0
              ? "Günlük 12 saat sınırı aşıldı."
              : "Harika! Tüm kurallara uygunsunuz."}
      </p>
    </StatCard>
  </div>
);
