import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// --- 1. React Query İthalatları ---
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

// --- 2. QueryClient Oluşturma ---
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Veriyi 5 dakika taze kabul et (Gereksiz re-fetch önler)
      retry: 1, // Hata olursa 1 kez daha dene
    },
  },
});

const Dashboard = lazy(() => import("./pages/Dashboard"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    // --- 3. Provider ile Sarmalama ---
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { zIndex: 9999 },
        }}
      />
      <Router>
        <div className="min-h-screen bg-slate-50">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="*" element={<div className="p-20 text-center text-slate-400">404 - Sayfa Bulunamadı</div>} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
