import React from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useShifts } from "./useShifts";
import type { IShift } from "../types";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useShifts Hook", () => {
  it("yeni vardiya eklendiğinde liste anında güncellenmeli", async () => {
    const { result } = renderHook(() => useShifts(), {
      wrapper: createWrapper(),
    });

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
