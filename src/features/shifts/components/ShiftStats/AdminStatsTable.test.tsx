import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useShifts } from "../../hooks/useShifts";
import React from "react";
import type { IShift } from "../../types";

const wrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

describe("useShifts Hook Testleri", () => {
  it("yeni vardiya eklendiğinde liste anında güncellenmeli (Optimistic UI)", async () => {
    const { result } = renderHook(() => useShifts(), { wrapper });

    const sahteVardiya: IShift = {
      id: "99",
      userId: "user-123",
      userName: "Yılmaz Test",
      title: "",
      start: new Date("2026-05-10T08:00:00"),
      end: new Date("2026-05-10T17:00:00"),
      status: "draft",
    };

    result.current.addShift(sahteVardiya);

    await waitFor(() => {
      const eklendiMi = result.current.shifts.some((s) => s.userName === "Yılmaz Test");
      expect(eklendiMi).toBe(true);
    });
  });
});
