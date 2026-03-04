import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import trLocale from "@fullcalendar/core/locales/tr";
import type { IShift } from "../types";

interface Props {
  shifts: IShift[];
  currentUserId: string;
  isAdmin: boolean;
  onDateSelect: (selectInfo: any) => void;
  onEventClick: (clickInfo: any) => void;
}

export const ShiftCalendar: React.FC<Props> = ({ shifts, currentUserId, isAdmin, onDateSelect, onEventClick }) => {
  const calendarEvents = shifts.map((s) => {
    const isMine = s.userId === currentUserId;
    const isApproved = s.status === "approved";

    if (isAdmin) {
      return {
        id: s.id,
        title: `${s.userName}: ${s.title}`,
        start: s.start,
        end: s.end,
        backgroundColor: isApproved ? "#10b981" : "#f59e0b",
        borderColor: "transparent",
        textColor: "#ffffff",
        display: "block",
      };
    }

    return {
      id: s.id,
      title: isMine ? s.title : "DOLU (KAPALI)",
      start: s.start,
      end: s.end,
      backgroundColor: isMine ? (isApproved ? "#10b981" : "#f59e0b") : "#f1f5f9",
      borderColor: isMine ? "transparent" : "#e2e8f0",
      textColor: isMine ? "#ffffff" : "#94a3b8",
      classNames: [
        "text-[10px] font-bold rounded-md px-1",
        !isMine ? "opacity-50 cursor-not-allowed border-dashed border" : "shadow-md cursor-pointer",
      ],
    };
  });

  return (
    <div className="shift-calendar-container bg-white rounded-3xl overflow-hidden shadow-inner p-2 border border-slate-100">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        locale={trLocale}
        events={calendarEvents}
        selectable={true}
        selectMirror={true}
        height="75vh"
        slotMinTime="00:00:00"
        slotMaxTime="24:00:00"
        scrollTime="08:00:00"
        allDaySlot={false}
        slotDuration="00:30:00"
        timeZone="local"
        selectAllow={(selectInfo) => {
          if (isAdmin) return true;
          const hasCollision = shifts.some((shift) => {
            if (shift.status !== "approved") return false;
            if (shift.userId === currentUserId) return false;

            const shiftStart = new Date(shift.start).getTime();
            const shiftEnd = new Date(shift.end).getTime();
            const selectionStart = new Date(selectInfo.start).getTime();
            const selectionEnd = new Date(selectInfo.end).getTime();

            return selectionStart < shiftEnd && selectionEnd > shiftStart;
          });

          return !hasCollision;
        }}
        select={onDateSelect}
        eventClick={(info) => {
          const isMine = shifts.find((s) => s.id === info.event.id)?.userId === currentUserId;
          if (!isAdmin && !isMine) return;

          onEventClick(info);
        }}
      />
    </div>
  );
};
