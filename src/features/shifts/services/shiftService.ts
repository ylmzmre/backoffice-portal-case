import axios from 'axios';
import type { IShift } from '../types';

const API = axios.create({ baseURL: 'http://localhost:3001' });

export const shiftService = {
  getShifts: async (): Promise<IShift[]> => {
    const { data } = await API.get('/shifts');
    return data;
  },

  addShift: async (shift: Omit<IShift, 'id'>): Promise<IShift> => {
    const { data } = await API.post('/shifts', shift);
    return data;
  },

  updateShift: async (shift: IShift): Promise<IShift> => {
    const { data } = await API.put(`/shifts/${shift.id}`, shift);
    return data;
  },

  deleteShift: async (id: string): Promise<void> => {
    await API.delete(`/shifts/${id}`);
  }
};