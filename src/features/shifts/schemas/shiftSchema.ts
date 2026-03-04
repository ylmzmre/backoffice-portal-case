import { z } from 'zod';

export const shiftSchema = z.object({
  userId: z.string().min(1, "Personel seçimi zorunludur"),
  userName: z.string(),
  date: z.string().min(1, "Tarih seçimi zorunludur"), // YYYY-MM-DD
  startTime: z.string().min(1, "Başlangıç saati zorunludur"), // HH:mm
  endTime: z.string().min(1, "Bitiş saati zorunludur"),     // HH:mm
  status: z.enum(['draft', 'approved', 'cancelled']),
  title: z.string().optional(),
}).refine((data) => {
  return data.startTime !== data.endTime;
}, {
  message: "Başlangıç ve bitiş saati aynı olamaz",
  path: ["endTime"],
});

export type ShiftFormData = z.infer<typeof shiftSchema>;