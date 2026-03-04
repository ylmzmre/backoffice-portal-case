import { processShiftData } from './processShift';

export const findShiftCollision = (formData: any, allShifts: any[], currentId?: string) => {

  const processedNewShift = processShiftData(formData);
  const newStart = new Date(processedNewShift.start).getTime();
  const newEnd = new Date(processedNewShift.end).getTime();

  return allShifts.find(existShift => {
    if (
      existShift.id === currentId || 
      existShift.status === 'cancelled' || 
      existShift.status !== 'approved' 
    ) {
      return false;
    }

    const existStart = new Date(existShift.start).getTime();
    const existEnd = new Date(existShift.end).getTime();

    return newStart < existEnd && newEnd > existStart;
  });
};