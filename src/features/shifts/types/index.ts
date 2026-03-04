export type ShiftStatus = 'draft' | 'approved' | 'cancelled';

export interface IShift {
  id: string;
  userId: string; 
  userName: string;
  start: Date;
  end: Date;
  status: ShiftStatus;
  title?: string;
}

export interface IShiftFilters {
  userId?: string;
  startDate: Date;
  endDate: Date;
}