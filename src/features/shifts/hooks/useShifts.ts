import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { shiftService } from "../services/shiftService";
import type { IShift } from "../types";
import toast from "react-hot-toast";

export const useShifts = () => {
  const queryClient = useQueryClient();

  // --- 1. VERİ ÇEKME ---
  const { data: shifts = [], isLoading } = useQuery<IShift[]>({
    queryKey: ["shifts"],
    queryFn: shiftService.getShifts,
    staleTime: 1000 * 60 * 5,
  });

  // --- 2. ÇAKIŞMA KONTROL MANTIĞI ---
  const checkCollision = (newShift: IShift, allShifts: IShift[]): { type: 'self' | 'other', with: string } | null => {
    const newStart = new Date(newShift.start).getTime();
    const newEnd = new Date(newShift.end).getTime();

    if (isNaN(newStart) || isNaN(newEnd)) return null;

    const collision = allShifts.find((existing) => {
      if (existing.id === newShift.id) return false;
      // İptal edilenleri ve reddedilenleri kontrolden çıkarıyoruz
      const inactive = ['cancelled', 'rejected'];
      if (inactive.includes(existing.status as string)) return false;

      const existStart = new Date(existing.start).getTime();
      const existEnd = new Date(existing.end).getTime();

      return newStart < existEnd && newEnd > existStart;
    });

    if (!collision) return null;

    return {
      type: collision.userId === newShift.userId ? 'self' : 'other',
      with: collision.userName
    };
  };

  // --- 3. EKLEME MUTASYONU ---
  const addShiftMutation = useMutation({
    mutationFn: shiftService.addShift,
    onMutate: async (newShift: IShift) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });
      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]) || [];

      const collision = checkCollision(newShift, previousShifts);
      if (collision) {
        const msg = collision.type === 'self' 
          ? "Bu saatlerde zaten aktif bir vardiyanız var!" 
          : `${collision.with} ile saatleriniz çakışıyor!`;
        
        // Sadece burada toast gösteriyoruz, onError'da bunu engelleyeceğiz
        toast.error(msg, { id: 'collision-alert', icon: '⚠️' });
        throw new Error(msg); 
      }

      queryClient.setQueryData<IShift[]>(["shifts"], [
        ...previousShifts,
        { ...newShift, id: `temp-${Date.now()}` },
      ]);
      return { previousShifts };
    },
    onError: (err: any, _, context) => {
      if (context?.previousShifts) queryClient.setQueryData(["shifts"], context.previousShifts);
      
      // EĞER hata onMutate'deki çakışma hatası ise (zaten toast basıldı), tekrar basma
      // Sadece bilinmeyen sistem hatalarını bas
      const isCollision = err.message.includes("çakışıyor") || err.message.includes("vardiyanız var");
      if (!isCollision) {
        toast.error(err.message || "Bir hata oluştu");
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["shifts"] }),
  });

  // --- 4. GÜNCELLEME MUTASYONU ---
  const updateShiftMutation = useMutation({
    mutationFn: shiftService.updateShift,
    onMutate: async (updatedShift: IShift) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });
      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]) || [];

      const collision = checkCollision(updatedShift, previousShifts);
      if (collision) {
        const msg = collision.type === 'self' 
          ? "Güncellemek istediğiniz saatlerde başka bir vardiyanız bulunuyor!" 
          : `Bu güncelleme ${collision.with} ile çakışmaya neden oluyor!`;
        
        toast.error(msg, { id: 'collision-alert', icon: '⚠️' });
        throw new Error(msg); // Buradaki "Collision detected" yazısını güncelledik
      }

      queryClient.setQueryData<IShift[]>(["shifts"], 
        previousShifts.map((s) => s.id === updatedShift.id ? { ...s, ...updatedShift } : s)
      );
      return { previousShifts };
    },
    onError: (err: any, _, context) => {
      if (context?.previousShifts) queryClient.setQueryData(["shifts"], context.previousShifts);
      
      const isCollision = err.message.includes("çakışma") || err.message.includes("vardiyanız");
      if (!isCollision) {
        toast.error(err.message);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["shifts"] }),
  });

  // --- 5. SİLME MUTASYONU ---
  const deleteShiftMutation = useMutation({
    mutationFn: shiftService.deleteShift,
    onMutate: async (shiftId: string) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });
      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]) || [];
      queryClient.setQueryData<IShift[]>(["shifts"], previousShifts.filter((s) => s.id !== shiftId));
      return { previousShifts };
    },
    onError: (_, __, context) => {
      if (context?.previousShifts) queryClient.setQueryData(["shifts"], context.previousShifts);
      toast.error("Vardiya silinemedi.");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["shifts"] }),
  });

  return {
    shifts,
    isLoading,
    addShift: addShiftMutation.mutateAsync,
    updateShift: updateShiftMutation.mutateAsync,
    deleteShift: deleteShiftMutation.mutateAsync,
    isAdding: addShiftMutation.isPending,
    isUpdating: updateShiftMutation.isPending,
    isDeleting: deleteShiftMutation.isPending,
  };
};