import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { shiftService } from "../services/shiftService";
import type { IShift } from "../types";

export const useShifts = () => {
  const queryClient = useQueryClient();

  const { data: shifts = [], isLoading } = useQuery<IShift[]>({
    queryKey: ["shifts"],
    queryFn: shiftService.getShifts,
    staleTime: 1000 * 60 * 5,
  });

  const updateShiftMutation = useMutation({
    mutationFn: (updatedShift: IShift) => 
      shiftService.updateShift(updatedShift),
    
    onMutate: async (updatedShift: IShift) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });

      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]);

      if (previousShifts) {
        queryClient.setQueryData<IShift[]>(["shifts"], 
          previousShifts.map((shift) => 
            shift.id === updatedShift.id ? { ...shift, ...updatedShift } : shift
          )
        );
      }

      return { previousShifts };
    },
    onError: (err, updatedShift, context) => {
      if (context?.previousShifts) {
        queryClient.setQueryData(["shifts"], context.previousShifts);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
  });

  const addShiftMutation = useMutation({
    mutationFn: shiftService.addShift,
    onMutate: async (newShift: IShift) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });
      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]);
      if (previousShifts) {
        queryClient.setQueryData<IShift[]>(["shifts"], [
          ...previousShifts,
          { ...newShift, id: `temp-${Date.now()}` },
        ]);
      }
      return { previousShifts };
    },
    onError: (_, __, context) => {
      if (context?.previousShifts) queryClient.setQueryData(["shifts"], context.previousShifts);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["shifts"] }),
  });

  const deleteShiftMutation = useMutation({
    mutationFn: shiftService.deleteShift,
    onMutate: async (shiftId: string) => {
      await queryClient.cancelQueries({ queryKey: ["shifts"] });
      const previousShifts = queryClient.getQueryData<IShift[]>(["shifts"]);
      if (previousShifts) {
        queryClient.setQueryData<IShift[]>(["shifts"], previousShifts.filter((s) => s.id !== shiftId));
      }
      return { previousShifts };
    },
    onError: (_, __, context) => {
      if (context?.previousShifts) queryClient.setQueryData(["shifts"], context.previousShifts);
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