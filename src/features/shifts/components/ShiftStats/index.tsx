import React, { useMemo } from "react";
import type { IShift } from "../../types";
import { AdminStatsTable } from "./AdminStatsTable";
import { StaffStatsCards } from "./StaffStatsCards";

interface Props {
  shifts: IShift[];
  isAdmin: boolean;
  currentUserId: string;
}

export const RULES = {
  MIN_WEEKLY: 25,
  MAX_WEEKLY: 45,
  MAX_DAILY: 12,
};

export const ShiftStats: React.FC<Props> = ({ shifts, isAdmin, currentUserId }) => {
  const analysisData = useMemo(() => {
    const approvedShifts = shifts.filter((s) => s.status === "approved");
    const userIds = Array.from(new Set(approvedShifts.map((s) => s.userId)));

    return userIds.map((uid) => {
      const userShifts = approvedShifts.filter((s) => s.userId === uid);
      const userName = userShifts[0]?.userName || "Bilinmiyor";

      const totalMs = userShifts.reduce((acc, s) => {
        return acc + (new Date(s.end).getTime() - new Date(s.start).getTime());
      }, 0);
      const weeklyHours = Math.round((totalMs / (1000 * 60 * 60)) * 10) / 10;

      const shiftsByDay: Record<string, number> = {};
      userShifts.forEach((s) => {
        const dateKey = new Date(s.start).toLocaleDateString("tr-TR", {
          day: "2-digit",
          month: "short",
        });
        const duration = (new Date(s.end).getTime() - new Date(s.start).getTime()) / (1000 * 60 * 60);
        shiftsByDay[dateKey] = (shiftsByDay[dateKey] || 0) + duration;
      });

      const violatedDays = Object.entries(shiftsByDay)
        .filter(([_, hours]) => hours > RULES.MAX_DAILY)
        .map(([date, hours]) => ({ date, hours: Math.round(hours * 10) / 10 }));

      return {
        userId: uid,
        userName,
        weeklyHours,
        violatedDays,
        isUnderMin: weeklyHours < RULES.MIN_WEEKLY,
        isOverMax: weeklyHours > RULES.MAX_WEEKLY,
      };
    });
  }, [shifts]);

  if (isAdmin) {
    return (
      <AdminStatsTable
        data={{
          data: analysisData,
          rules: RULES,
        }}
      />
    );
  }

  const myData = analysisData.find((d) => d.userId === currentUserId) || {
    weeklyHours: 0,
    violatedDays: [],
    isUnderMin: true,
    isOverMax: false,
  };

  return <StaffStatsCards myData={myData} rules={RULES} />;
};
