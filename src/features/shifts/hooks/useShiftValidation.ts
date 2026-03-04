import type { IShift } from '../types';
import { differenceInMinutes, isBefore } from 'date-fns';

export const useShiftValidation = (existingShifts: IShift[], currentUser: any) => {
  
  const validateShift = (newShift: Omit<IShift, 'id'>, isUpdate = false) => {
    const start = new Date(newShift.start);
    const end = new Date(newShift.end);

    if (currentUser.role !== 'admin' && newShift.userId !== currentUser.id) {
      throw new Error("Sadece kendi vardiyalarınızı yönetebilir veya admin yetkisiyle işlem yapabilirsiniz.");
    }

    if (isBefore(end, start)) {
       console.log("error");
    }

    const durationMin = Math.abs(differenceInMinutes(end, start));
    if (durationMin < 60) throw new Error("Bir vardiya en az 1 saat olmalıdır.");
    if (durationMin > 12 * 60) throw new Error("Bir vardiya 12 saati aşamaz.");


    const collision = existingShifts.find(s => {
      if (s.userId !== newShift.userId) return false;
      if (isUpdate && (s as any).id === (newShift as any).id) return false;

      return start < new Date(s.end) && end > new Date(s.start);
    });

    if (collision) {
      throw new Error(`Personelin bu saatlerde zaten bir vardiyası var (${collision.status === 'approved' ? 'Onaylı' : 'Taslak'}).`);
    }

    if (isUpdate && newShift.status === 'approved' && currentUser.role !== 'admin') {
      throw new Error("Onaylanmış bir vardiyayı sadece yöneticiler değiştirebilir.");
    }

    return true;
  };

  return { validateShift };
};