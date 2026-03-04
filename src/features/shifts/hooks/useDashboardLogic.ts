import { useState, useMemo } from 'react';
import type { IShift } from '../types';
import type { ShiftFormData } from '../schemas/shiftSchema';
import { processShiftData } from '../utils/processShift';
import { findShiftCollision } from '../utils/collision';
import toast from 'react-hot-toast';

interface User {
  id: string;
  name: string;
  role: string;
}

export const useDashboardLogic = (
  shifts: IShift[], 
  currentUser: User,
  addShift: (data: any) => Promise<any>,
  updateShift: (data: any) => Promise<any>
) => {
  const [selectedEvent, setSelectedEvent] = useState<(Partial<ShiftFormData> & { id?: string }) | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };


  const calendarShifts = useMemo(() => {
    const activeShifts = shifts.filter((s) => s.status !== "cancelled");
    if (currentUser.role === "admin") return activeShifts;
    return activeShifts.filter((s) => s.userId === currentUser.id || s.status === "approved");
  }, [shifts, currentUser]);


  const handleDateSelect = (selectInfo: any) => {
    const s = selectInfo.start;
    const e = selectInfo.end;
    setSelectedEvent({
      date: formatDate(s),
      startTime: formatTime(s),
      endTime: formatTime(e),
      userId: currentUser.id,
      userName: currentUser.name,
      status: "draft",
    });
    setIsModalOpen(true);
  };

  const handleEventClick = (clickInfo: any) => {
    const shift = shifts.find((s) => s.id === clickInfo.event.id);
    if (shift) {
      if (currentUser.role !== "admin" && shift.userId !== currentUser.id) return;
      
      const s = new Date(shift.start);
      const e = new Date(shift.end);

      setSelectedEvent({
        id: shift.id,
        title: shift.title,
        date: formatDate(s),
        startTime: formatTime(s),
        endTime: formatTime(e),
        userId: shift.userId,
        userName: shift.userName,
        status: shift.status as any,
      });
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };


  const handleFormSubmit = async (formData: ShiftFormData) => {
    try {

      const collision = findShiftCollision(formData, shifts, selectedEvent?.id);
      if (collision) {
        toast.error(`BU SAATLER DOLU! (${collision.userName} ile çakışıyor)`, { 
            style: { background: "#ef4444", color: "#fff" } 
        });
        return;
      }


      const MAX_WEEKLY_HOURS = 45;
      const targetUserId = formData.userId;
      
      const currentTotalMs = shifts
        .filter(s => s.userId === targetUserId && s.id !== selectedEvent?.id && s.status !== 'cancelled')
        .reduce((acc, s) => acc + (new Date(s.end).getTime() - new Date(s.start).getTime()), 0);

      const currentTotalHours = currentTotalMs / (1000 * 60 * 60);
      const remainingHours = MAX_WEEKLY_HOURS - currentTotalHours;

      const processed = processShiftData(formData);
      const newDurationHours = (new Date(processed.end).getTime() - new Date(processed.start).getTime()) / (1000 * 60 * 60);

      if (newDurationHours > remainingHours && currentUser.role !== 'admin') {
        const formattedRemaining = Math.max(0, Math.round(remainingHours * 10) / 10);
        toast.error(`LİMİT AŞIMI: En fazla ${formattedRemaining} saatlik vardiya girebilirsiniz!`);
        return;
      }


      let statusToSave = formData.status || "draft";
      if (currentUser.role === "admin") {
        statusToSave = "approved";
      } else {
        statusToSave = "draft"; 
      }

      if (statusToSave === "approved") {
        const newStart = new Date(processed.start).getTime();
        const newEnd = new Date(processed.end).getTime();

        const overlappingDrafts = shifts.filter((s) => {
          if (s.id === selectedEvent?.id || s.status !== "draft") return false;
          const existStart = new Date(s.start).getTime();
          const existEnd = new Date(s.end).getTime();
          return newStart < existEnd && newEnd > existStart;
        });

        for (const draft of overlappingDrafts) {
          await updateShift({ ...draft, status: "cancelled", title: `[İPTAL] ${draft.title}` });
        }
      }

      const finalData = { ...processed, status: statusToSave };
      if (selectedEvent?.id) {
        await updateShift({ ...finalData, id: selectedEvent.id });
        toast.success("Vardiya güncellendi.");
      } else {
        await addShift(finalData);
        toast.success(currentUser.role === "admin" ? "Vardiya atandı." : "Vardiya talebi iletildi.");
      }

      closeModal();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleCancelShift = async (shiftId: string) => {
  try {
    const shift = shifts.find(s => s.id === shiftId);
    if (shift) {
      await updateShift({ ...shift, status: 'cancelled' });
      toast.success("Vardiya iptal edildi.");
      closeModal();
    }
  } catch (error) {
    toast.error("İptal işlemi başarısız.");
  }
};

  return {
    calendarShifts,
    selectedEvent,
    isModalOpen,
    handleDateSelect,
    handleEventClick,
    handleFormSubmit,
    handleCancelShift,
    closeModal,
  };
};